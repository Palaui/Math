import { posix } from 'node:path';

export const REPOSITORY_URL = 'https://github.com/Palaui/Math';
export const RELEASE_BRANCH = 'main';

const SITE_PAGES = [
  /^projects\/[^/]+\/README\.md$/,
  /^projects\/[^/]+\/theory\/[^/]+\.md$/,
  /^projects\/[^/]+\/lean\/.+\.lean$/,
];
const EXTERNAL = /^[a-z][a-z0-9+.-]*:/i;

export function sitePathOf(sourcePath: string): string {
  if (/^projects\/[^/]+\/README\.md$/.test(sourcePath)) {
    return sourcePath.replace(/README\.md$/, 'index.html');
  }
  return sourcePath.replace(/\.(md|lean)$/, '.html');
}

export function isSitePage(sourcePath: string): boolean {
  return SITE_PAGES.some((pattern) => pattern.test(sourcePath));
}

export function rewriteHref(href: string, sourcePath: string): string {
  if (href === '' || href.startsWith('#') || EXTERNAL.test(href)) return href;
  const hashIndex = href.indexOf('#');
  const target = hashIndex === -1 ? href : href.slice(0, hashIndex);
  const anchor = hashIndex === -1 ? '' : href.slice(hashIndex);
  const resolved = posix.normalize(posix.join(posix.dirname(sourcePath), target));
  if (isSitePage(resolved)) {
    const relative = posix.relative(posix.dirname(sitePathOf(sourcePath)), sitePathOf(resolved));
    return `${relative}${anchor}`;
  }
  return `${REPOSITORY_URL}/blob/${RELEASE_BRANCH}/${resolved}${anchor}`;
}

export function relativeRoot(sitePath: string): string {
  const depth = sitePath.split('/').length - 1;
  return depth === 0 ? './' : '../'.repeat(depth);
}
