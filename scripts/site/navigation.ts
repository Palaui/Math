import { escapeHtml } from './layout.ts';

export interface Action {
  label: string;
  href: string;
  primary?: boolean;
  external?: boolean;
}

const ARROW_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13"/><path d="m13 6.5 5.5 5.5-5.5 5.5"/></svg>';
const EXTERNAL_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5"/><path d="M19 5 11 13"/><path d="M17 14v5H5V7h5"/></svg>';

const CONTENTS_LIST = /(<h2 id="contents">[\s\S]*?<\/h2>\s*)<ol>([\s\S]*?)<\/ol>/;
const CONTENTS_ITEM = /<li>\s*<a href="([^"]+)">([\s\S]*?)<\/a>:\s*([\s\S]*?)<\/li>/g;

function capitalized(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function actionsHtml(actions: Action[]): string {
  if (actions.length === 0) return '';
  const buttons = actions.map((action) => {
    const classes = action.primary ? 'button primary' : 'button';
    const icon = action.external ? EXTERNAL_ICON : action.primary ? ARROW_ICON : '';
    const target = action.external ? ' rel="noopener"' : '';
    return `<a class="${classes}" href="${action.href}"${target}><span>${escapeHtml(action.label)}</span>${icon}</a>`;
  });
  return `<div class="actions">${buttons.join('')}</div>`;
}

export function contentsAsCards(html: string): string {
  return html.replace(CONTENTS_LIST, (_match, heading: string, items: string) => {
    const cards = [...items.matchAll(CONTENTS_ITEM)].map(
      ([, href, title, description], index) =>
        `<li class="page-card-item"><a class="page-card" href="${href}"><span class="page-card-number">${index + 1}</span><span class="page-card-title">${title}</span><span class="page-card-text">${capitalized(description?.trim() ?? '')}</span></a></li>`,
    );
    return `${heading}<ol class="page-cards">${cards.join('')}</ol>`;
  });
}
