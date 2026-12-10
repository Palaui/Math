import { escapeHtml } from './layout.ts';

export interface PagerLink {
  title: string;
  href: string;
}

export function inReadingOrder(paths: string[], readme: string, folder: string): string[] {
  const position = (path: string): number => {
    const mention = readme.indexOf(path.slice(folder.length + 1));
    return mention === -1 ? Number.POSITIVE_INFINITY : mention;
  };
  return [...paths].sort(
    (first, second) => position(first) - position(second) || first.localeCompare(second),
  );
}

const PREVIOUS_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5.5-6.5 6.5 6.5 6.5"/></svg>';
const NEXT_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 5.5 6.5 6.5-6.5 6.5"/></svg>';

function pagerLinkHtml(link: PagerLink, direction: 'previous' | 'next'): string {
  const word = direction === 'previous' ? 'Previous' : 'Next';
  const text = `<span class="pager-text"><span class="pager-word">${word}</span><span class="pager-title">${escapeHtml(link.title)}</span></span>`;
  const content = direction === 'previous' ? `${PREVIOUS_ICON}${text}` : `${text}${NEXT_ICON}`;
  return `<a class="button pager-${direction}" href="${link.href}" rel="${direction === 'previous' ? 'prev' : 'next'}">${content}</a>`;
}

export function pagerHtml(previous?: PagerLink, next?: PagerLink): string {
  if (!previous && !next) return '';
  const parts = [
    previous ? pagerLinkHtml(previous, 'previous') : '',
    next ? pagerLinkHtml(next, 'next') : '',
  ];
  return `<nav class="pager" aria-label="Previous and next">${parts.join('')}</nav>`;
}
