const WIDE_QUERY = '(min-width: 64rem)';

function linksById(nav: HTMLElement): Map<string, HTMLAnchorElement> {
  const links = new Map<string, HTMLAnchorElement>();
  for (const link of nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')) {
    links.set(decodeURIComponent(link.hash.slice(1)), link);
  }
  return links;
}

function markCurrent(nav: HTMLElement, link: HTMLAnchorElement | undefined): void {
  for (const other of nav.querySelectorAll('a[aria-current]'))
    other.removeAttribute('aria-current');
  const label = nav.querySelector<HTMLElement>('.contents-current');
  if (!link) {
    if (label) label.textContent = '';
    return;
  }
  link.setAttribute('aria-current', 'true');
  if (label) label.textContent = link.textContent ?? '';
}

function currentHeading(headings: HTMLElement[]): HTMLElement | undefined {
  const line = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  let current: HTMLElement | undefined;
  for (const heading of headings) {
    if (heading.getBoundingClientRect().top <= line + 8) current = heading;
  }
  return current;
}

export function setUpContents(): void {
  const nav = document.querySelector<HTMLElement>('nav.contents');
  const fold = nav?.querySelector<HTMLDetailsElement>('details');
  if (!nav || !fold) return;
  const links = linksById(nav);
  const headings = [...links.keys()]
    .map((id) => document.getElementById(id))
    .filter((heading): heading is HTMLElement => heading !== null);
  const wide = matchMedia(WIDE_QUERY);
  const fitFold = (): void => {
    fold.open = wide.matches;
  };
  fitFold();
  wide.addEventListener('change', fitFold);
  nav.addEventListener('click', (event) => {
    if (!wide.matches && event.target instanceof Element && event.target.closest('a')) {
      fold.open = false;
    }
  });
  let scheduled = false;
  const update = (): void => {
    scheduled = false;
    markCurrent(nav, links.get(currentHeading(headings)?.id ?? ''));
  };
  addEventListener(
    'scroll',
    () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}
