import { parseView, readStoredView, shownView, storeView, type View } from './views.ts';

function blockTabs(block: HTMLElement): HTMLButtonElement[] {
  return [...block.querySelectorAll<HTMLButtonElement>(':scope > .block-head [role="tab"]')];
}

function availableViews(block: HTMLElement): View[] {
  return blockTabs(block)
    .filter((tab) => !tab.disabled)
    .map((tab) => parseView(tab.dataset.part));
}

function showPart(block: HTMLElement, part: View): void {
  for (const tab of blockTabs(block)) {
    const selected = tab.dataset.part === part;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
  for (const panel of block.querySelectorAll<HTMLElement>(':scope > .block-part')) {
    panel.hidden = panel.dataset.part !== part;
  }
}

function showView(blocks: HTMLElement[], view: View): void {
  for (const block of blocks) showPart(block, shownView(view, availableViews(block)));
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-view-choice]')) {
    button.setAttribute('aria-pressed', String(button.dataset.viewChoice === view));
  }
}

export function setUpBlockTabs(): void {
  const blocks = [...document.querySelectorAll<HTMLElement>('section.block')];
  showView(blocks, readStoredView());
  for (const button of document.querySelectorAll<HTMLButtonElement>('[data-view-choice]')) {
    button.addEventListener('click', () => {
      const view = parseView(button.dataset.viewChoice);
      storeView(view);
      showView(blocks, view);
    });
  }
  for (const block of blocks) {
    for (const tab of blockTabs(block).filter((candidate) => !candidate.disabled)) {
      tab.addEventListener('click', () => showPart(block, parseView(tab.dataset.part)));
      tab.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        const tabs = blockTabs(block).filter((candidate) => !candidate.disabled);
        const step = event.key === 'ArrowRight' ? 1 : -1;
        const next = tabs[(tabs.indexOf(tab) + step + tabs.length) % tabs.length];
        if (!next) return;
        showPart(block, parseView(next.dataset.part));
        next.focus();
      });
    }
  }
}
