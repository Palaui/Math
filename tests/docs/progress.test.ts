import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const FOLDER = 'design/Progress';
const ARCHIVE = `${FOLDER}/archive`;
const files = readdirSync(FOLDER).filter((name) => name.endsWith('.md'));
const SEASON_FILE = /^PROGRESS_[SABGPR]\d{2}\.md$/;
const seasons = readdirSync(ARCHIVE).filter((name) => SEASON_FILE.test(name));
const ENTRY_GLUED = /[^\n]- \*\*\d{4}-\d{2}-\d{2}/;

describe('progress logs', () => {
  it.each(files)('%s keeps its header and starts each entry on its own line', (name) => {
    const text = readFileSync(`${FOLDER}/${name}`, 'utf-8');
    expect(text).toMatch(/Newest entries at the top\.\n(\n- \*\*|$)/);
    expect(text).not.toMatch(ENTRY_GLUED);
  });

  it.each(seasons)('the archived %s starts each entry on its own line and is listed', (name) => {
    const text = readFileSync(`${ARCHIVE}/${name}`, 'utf-8');
    expect(text).not.toMatch(ENTRY_GLUED);
    expect(text).toMatch(/^# Progress: [SABGPR] \d+/);
    expect(readFileSync(`${ARCHIVE}/README.md`, 'utf-8')).toContain(`(${name})`);
  });
});
