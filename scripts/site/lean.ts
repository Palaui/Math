import { codeToHtml } from 'shiki';

export async function highlightLean(source: string): Promise<string> {
  return codeToHtml(source.trimEnd(), {
    lang: 'lean4',
    themes: { light: 'github-light', dark: 'github-dark' },
    defaultColor: false,
  });
}
