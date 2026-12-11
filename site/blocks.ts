function showPart(block: HTMLElement, part: string): void {
  for (const tab of block.querySelectorAll<HTMLButtonElement>(
    ':scope > .block-head [role="tab"]',
  )) {
    const selected = tab.dataset.part === part;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
  }
  for (const panel of block.querySelectorAll<HTMLElement>(':scope > .block-part')) {
    panel.hidden = panel.dataset.part !== part;
  }
}

function enabledTabs(block: HTMLElement): HTMLButtonElement[] {
  return [
    ...block.querySelectorAll<HTMLButtonElement>(
      ':scope > .block-head [role="tab"]:not(:disabled)',
    ),
  ];
}

export function setUpBlockTabs(): void {
  for (const block of document.querySelectorAll<HTMLElement>('section.block')) {
    showPart(block, 'math');
    for (const tab of enabledTabs(block)) {
      tab.addEventListener('click', () => showPart(block, tab.dataset.part ?? 'math'));
      tab.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
        const tabs = enabledTabs(block);
        const step = event.key === 'ArrowRight' ? 1 : -1;
        const next = tabs[(tabs.indexOf(tab) + step + tabs.length) % tabs.length];
        if (!next) return;
        showPart(block, next.dataset.part ?? 'math');
        next.focus();
      });
    }
  }
}
