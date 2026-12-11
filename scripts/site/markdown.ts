import { katex } from '@mdit/plugin-katex';
import MarkdownIt from 'markdown-it';
import { type ContentsEntry, type ContentsEnvironment, headingContents } from './contents.ts';
import { rewriteHref } from './links.ts';
import { type ResultsEnvironment, resultBoxes, withViewSwitch } from './results.ts';

export interface RenderedPage {
  title: string;
  html: string;
  contents: ContentsEntry[];
}

export function firstHeading(markdown: string): string {
  const heading = markdown.split(/\r?\n/).find((line) => line.startsWith('# '));
  return heading ? heading.slice(2).trim() : '';
}

export function firstParagraph(markdown: string): string {
  const blocks = markdown.split(/\r?\n\s*\r?\n/).map((block) => block.trim());
  return blocks.find((block) => block !== '' && !block.startsWith('#')) ?? '';
}

export function createRenderer(sourcePath: string) {
  const markdown = new MarkdownIt({ html: false, linkify: false, typographer: false })
    .use(katex)
    .use(resultBoxes)
    .use(headingContents);
  const renderLinkOpen =
    markdown.renderer.rules.link_open ??
    ((tokens, index, options, _environment, self) => self.renderToken(tokens, index, options));
  markdown.renderer.rules.link_open = (tokens, index, options, environment, self) => {
    const token = tokens[index];
    const href = token?.attrGet('href');
    if (token && href !== null && href !== undefined) {
      token.attrSet('href', rewriteHref(String(href), sourcePath));
    }
    return renderLinkOpen(tokens, index, options, environment, self);
  };
  return markdown;
}

export function renderMarkdown(
  markdown: string,
  sourcePath: string,
  leanSnippets?: Map<string, string>,
): RenderedPage {
  const environment: ContentsEnvironment & ResultsEnvironment = leanSnippets
    ? { leanSnippets }
    : {};
  const html = withViewSwitch(createRenderer(sourcePath).render(markdown, environment));
  return { title: firstHeading(markdown), html, contents: environment.contents ?? [] };
}
