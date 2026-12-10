export type Dialect = 'bash' | 'powershell';

interface Heredoc {
  tag: string;
  stripsTabs: boolean;
  expands: boolean;
}

const MAX_DEPTH = 5;
const SHELL_RUNNER =
  /^(bash|sh|zsh|dash|ksh|eval|cmd|pwsh|powershell|iex|invoke-expression)(\.exe)?$/i;
const POWERSHELL_RUNNER = /^(pwsh|powershell|iex|invoke-expression)(\.exe)?$/i;
const COMMAND_END = new Set([';', '|', '&', '(', ')', '\n']);
const HEREDOC_TAG_END = /[\s;&|<>()]/;
const BASH_ESCAPABLE = ['$', '`', '"', '\\', '\n'];

export function baseName(word: string): string {
  return word.split(/[\\/]/).pop() ?? word;
}

function runnerOf(words: string[]): string | undefined {
  return words.map(baseName).find((word) => SHELL_RUNNER.test(word));
}

function closingQuote(source: string, from: number, quote: string, escapeChar: string): number {
  let index = from;
  while (index < source.length && source[index] !== quote) {
    index += source[index] === escapeChar && quote === '"' ? 2 : 1;
  }
  return Math.min(index, source.length);
}

function closingParen(source: string, from: number, escapeChar: string): number {
  let depth = 1;
  let index = from;
  while (index < source.length) {
    const char = source[index];
    if (char === escapeChar) {
      index += 2;
      continue;
    }
    if (char === "'" || char === '"') {
      index = closingQuote(source, index + 1, char, escapeChar) + 1;
      continue;
    }
    depth += char === '(' ? 1 : char === ')' ? -1 : 0;
    if (depth === 0) {
      return index;
    }
    index += 1;
  }
  return source.length;
}

function substitutionsIn(text: string, dialect: Dialect): string[] {
  const escapeChar = dialect === 'powershell' ? '`' : '\\';
  const found: string[] = [];
  let index = 0;
  while (index < text.length) {
    const char = text[index];
    if (char === escapeChar) {
      index += 2;
    } else if (char === '$' && text[index + 1] === '(') {
      const end = closingParen(text, index + 2, escapeChar);
      found.push(text.slice(index + 2, end));
      index = end + 1;
    } else if (char === '`') {
      const end = text.indexOf('`', index + 1);
      const stop = end === -1 ? text.length : end;
      found.push(text.slice(index + 1, stop));
      index = stop + 1;
    } else {
      index += 1;
    }
  }
  return found;
}

function parse(source: string, dialect: Dialect, depth: number): string[][] {
  if (depth > MAX_DEPTH) {
    return [];
  }
  const powershell = dialect === 'powershell';
  const escapeChar = powershell ? '`' : '\\';
  const commands: string[][] = [];
  const nested: string[][] = [];
  let words: string[] = [];
  let word: string | undefined;
  let heredocs: Heredoc[] = [];
  let lineStart = 0;
  let index = 0;

  const add = (text: string): void => {
    word = (word ?? '') + text;
  };
  const endWord = (): void => {
    if (word !== undefined) {
      words.push(word);
      word = undefined;
    }
  };
  const endCommand = (): void => {
    endWord();
    if (words.length > 0) {
      commands.push(words);
      words = [];
    }
  };
  const nest = (text: string, nestedDialect: Dialect = dialect): void => {
    nested.push(...parse(text, nestedDialect, depth + 1));
  };
  const nestSubstitutions = (text: string): void => {
    for (const inner of substitutionsIn(text, dialect)) {
      nest(inner);
    }
  };

  const readSubstitution = (): void => {
    const end = closingParen(source, index + 2, escapeChar);
    nest(source.slice(index + 2, end));
    add(source.slice(index, end + 1));
    index = end + 1;
  };

  const readBackticks = (): void => {
    const end = source.indexOf('`', index + 1);
    const stop = end === -1 ? source.length : end;
    nest(source.slice(index + 1, stop));
    add(source.slice(index, stop + 1));
    index = stop + 1;
  };

  const readSingleQuoted = (): void => {
    add('');
    index += 1;
    while (index < source.length) {
      if (source[index] === "'") {
        if (powershell && source[index + 1] === "'") {
          add("'");
          index += 2;
          continue;
        }
        break;
      }
      add(source[index] ?? '');
      index += 1;
    }
    index += 1;
  };

  const readDoubleQuoted = (): void => {
    add('');
    index += 1;
    while (index < source.length) {
      const char = source[index] ?? '';
      const next = source[index + 1];
      if (char === '"') {
        if (powershell && next === '"') {
          add('"');
          index += 2;
          continue;
        }
        break;
      }
      if (char === escapeChar && next !== undefined) {
        add(powershell || BASH_ESCAPABLE.includes(next) ? next : char + next);
        index += 2;
      } else if (char === '$' && next === '(') {
        readSubstitution();
      } else if (char === '`' && !powershell) {
        readBackticks();
      } else {
        add(char);
        index += 1;
      }
    }
    index += 1;
  };

  const readHereString = (): boolean => {
    const quote = source[index + 1];
    const opening = /^@['"][ \t]*\r?\n/.exec(source.slice(index));
    if (!opening || (quote !== "'" && quote !== '"')) {
      return false;
    }
    const bodyStart = index + opening[0].length;
    const end = source.indexOf(`\n${quote}@`, bodyStart - 1);
    const bodyEnd = end === -1 ? source.length : end;
    const body = source.slice(bodyStart, bodyEnd);
    if (quote === '"') {
      nestSubstitutions(body);
    }
    add(body);
    index = bodyEnd + 3;
    return true;
  };

  const readHeredocOperator = (): void => {
    endWord();
    if (source[index + 2] === '<') {
      index += 3;
      return;
    }
    let cursor = index + 2;
    const stripsTabs = source[cursor] === '-';
    cursor += stripsTabs ? 1 : 0;
    while (source[cursor] === ' ' || source[cursor] === '\t') {
      cursor += 1;
    }
    let tag = '';
    let expands = true;
    while (cursor < source.length && !HEREDOC_TAG_END.test(source[cursor] ?? '')) {
      const char = source[cursor] ?? '';
      if (char === "'" || char === '"') {
        const end = closingQuote(source, cursor + 1, char, '\\');
        tag += source.slice(cursor + 1, end);
        cursor = end + 1;
        expands = false;
      } else if (char === '\\') {
        tag += source[cursor + 1] ?? '';
        cursor += 2;
        expands = false;
      } else {
        tag += char;
        cursor += 1;
      }
    }
    if (tag !== '') {
      heredocs.push({ tag, stripsTabs, expands });
    }
    index = cursor;
  };

  const readHeredocBodies = (): void => {
    const feedsShell = commands.slice(lineStart).some((command) => runnerOf(command));
    for (const heredoc of heredocs) {
      const lines: string[] = [];
      while (index < source.length) {
        const end = source.indexOf('\n', index);
        const stop = end === -1 ? source.length : end;
        const line = source.slice(index, stop).replace(/\r$/, '');
        index = stop + 1;
        if ((heredoc.stripsTabs ? line.replace(/^\t+/, '') : line) === heredoc.tag) {
          break;
        }
        lines.push(line);
      }
      const body = lines.join('\n');
      if (feedsShell) {
        nest(body);
      } else if (heredoc.expands) {
        nestSubstitutions(body);
      }
    }
    heredocs = [];
  };

  while (index < source.length) {
    const char = source[index] ?? '';
    const next = source[index + 1];
    if (char === '\n') {
      endCommand();
      index += 1;
      if (heredocs.length > 0) {
        readHeredocBodies();
      }
      lineStart = commands.length;
    } else if (char === ' ' || char === '\t' || char === '\r') {
      endWord();
      index += 1;
    } else if (char === escapeChar) {
      if (next === '\n') {
        index += 2;
      } else if (next === '\r' && source[index + 2] === '\n') {
        index += 3;
      } else {
        add(next ?? '');
        index += 2;
      }
    } else if (char === '#' && word === undefined) {
      const end = source.indexOf('\n', index);
      index = end === -1 ? source.length : end;
    } else if (char === '$' && next === '(') {
      readSubstitution();
    } else if (char === '`') {
      readBackticks();
    } else if (char === "'") {
      readSingleQuoted();
    } else if (char === '"') {
      readDoubleQuoted();
    } else if (powershell && char === '@' && readHereString()) {
    } else if (!powershell && char === '<' && next === '<') {
      readHeredocOperator();
    } else if (COMMAND_END.has(char)) {
      endCommand();
      index += 1;
    } else {
      add(char);
      index += 1;
    }
  }
  endCommand();

  const payloads = commands.flatMap((command) => {
    const runner = runnerOf(command);
    if (!runner) {
      return [];
    }
    const payloadDialect: Dialect = POWERSHELL_RUNNER.test(runner) ? 'powershell' : 'bash';
    return command
      .filter((text) => /\s/.test(text))
      .flatMap((text) => parse(text, payloadDialect, depth + 1));
  });

  return [...commands, ...nested, ...payloads];
}

export function shellCommands(source: string, dialect: Dialect): string[][] {
  return parse(source, dialect, 0);
}
