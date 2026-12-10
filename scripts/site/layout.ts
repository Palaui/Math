export interface Crumb {
  label: string;
  href?: string;
}

export interface ContentsLink {
  id: string;
  level: 2 | 3;
  html: string;
}

export interface PageFrame {
  title: string;
  root: string;
  crumbs: Crumb[];
  body: string;
  contents?: ContentsLink[];
  version: string;
}

export function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

const ICONS = {
  auto: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" class="fill"/></svg>',
  light:
    '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/></svg>',
  dark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>',
} as const;

const THEME_LABELS = { auto: 'Auto', light: 'Light', dark: 'Dark' } as const;

export function themeSwitchHtml(): string {
  const buttons = (Object.keys(THEME_LABELS) as (keyof typeof THEME_LABELS)[]).map(
    (choice) =>
      `<button type="button" data-theme-choice="${choice}" aria-pressed="${choice === 'auto'}" title="${THEME_LABELS[choice]} theme" aria-label="${THEME_LABELS[choice]} theme">${ICONS[choice]}<span class="theme-label" aria-hidden="true">${THEME_LABELS[choice]}</span></button>`,
  );
  return `<div class="theme-switch" role="group" aria-label="Theme">${buttons.join('')}</div>`;
}

export function crumbsHtml(crumbs: Crumb[]): string {
  const items = crumbs.map((crumb, index) => {
    const last = index === crumbs.length - 1;
    const content =
      crumb.href && !last
        ? `<a href="${crumb.href}">${escapeHtml(crumb.label)}</a>`
        : `<span${last ? ' aria-current="page"' : ''}>${escapeHtml(crumb.label)}</span>`;
    return `<li>${content}</li>`;
  });
  return `<nav class="crumbs" aria-label="Path"><ol>${items.join('')}</ol></nav>`;
}

export function contentsHtml(contents: ContentsLink[]): string {
  const items = contents.map(
    (entry) => `<li class="level-${entry.level}"><a href="#${entry.id}">${entry.html}</a></li>`,
  );
  return `<nav class="contents" aria-label="Contents"><details class="contents-fold"><summary><span class="contents-title">Contents</span><span class="contents-current"></span></summary><ol>${items.join('')}</ol></details></nav>`;
}

export function bodyHtml(body: string, contents: ContentsLink[] = []): string {
  if (contents.length < 2) return body;
  const titleEnd = body.indexOf('</h1>');
  const title = titleEnd >= 0 ? body.slice(0, titleEnd + 5) : '';
  const rest = titleEnd >= 0 ? body.slice(titleEnd + 5) : body;
  return `${title}<div class="with-contents">${contentsHtml(contents)}<article class="article">
${rest}
</article></div>`;
}

const BACK_ICON =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5.5-6.5 6.5 6.5 6.5"/></svg>';

export function parentCrumb(crumbs: Crumb[]): Crumb | undefined {
  return crumbs
    .slice(0, -1)
    .reverse()
    .find((crumb) => crumb.href);
}

export function backHtml(crumbs: Crumb[]): string {
  const parent = parentCrumb(crumbs);
  if (!parent?.href) return '';
  const label = escapeHtml(parent.label);
  return `<a class="button back" href="${parent.href}" aria-label="Back to ${label}">${BACK_ICON}<span class="back-label">${label}</span></a>`;
}

export function headerHtml(crumbs: Crumb[]): string {
  return `<header class="site-header"><div class="site-header-inner"><div class="header-start">${backHtml(crumbs)}${crumbsHtml(crumbs)}</div>${themeSwitchHtml()}</div></header>`;
}

export function pageHtml(frame: PageFrame): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="color-scheme" content="light dark" />
    <title>${escapeHtml(frame.title)}</title>
    <script src="${frame.root}theme.js"></script>
    <link rel="stylesheet" href="${frame.root}katex/katex.min.css" />
    <link rel="stylesheet" href="${frame.root}site.css" />
    <script type="module" src="${frame.root}site.js"></script>
  </head>
  <body class="reading">
    ${headerHtml(frame.crumbs)}
    <main class="page">
${bodyHtml(frame.body, frame.contents)}
    </main>
    <footer class="site-footer">${escapeHtml(frame.version)}</footer>
  </body>
</html>
`;
}
