// Progressive enhancement for filter chips. Chips are real links to pre-rendered filtered
// pages (work without JS). With JS they become toggle buttons that filter in place.
// Markup: [data-filter-chips data-base="/events" data-path="/events/" data-anchor="#list"]
//         > a[data-filter="key"]   and   [data-filter-list] > [data-key="key"]
document.querySelectorAll<HTMLElement>('[data-filter-chips]').forEach((group) => {
  const scope = group.closest('section') ?? document;
  const chips = [...group.querySelectorAll<HTMLAnchorElement>('a[data-filter]')];
  const items = [...scope.querySelectorAll<HTMLElement>('[data-filter-list] > [data-key]')];
  const count = scope.querySelector<HTMLElement>('[data-count]');
  const empty = scope.querySelector<HTMLElement>('[data-empty]');
  const { base = '', path = '', anchor = '' } = group.dataset;

  const apply = (key: string) => {
    let n = 0;
    items.forEach((el) => { const show = !key || el.dataset.key === key; el.hidden = !show; if (show) n++; });
    chips.forEach((c) => { c.removeAttribute('aria-current'); c.setAttribute('aria-pressed', String((c.dataset.filter || '') === key)); });
    if (count) count.textContent = `${n} of ${items.length} shown`;
    if (empty) empty.hidden = n > 0;
  };
  chips.forEach((c) => {
    c.setAttribute('role', 'button');
    c.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      const key = c.dataset.filter || '';
      apply(key);
      history.replaceState(null, '', (key ? path + key : base) + anchor);
    });
    c.addEventListener('keydown', (e) => { if (e.key === ' ') { e.preventDefault(); c.click(); } });
  });
  const current = chips.find((c) => c.getAttribute('aria-current') === 'page');
  apply(current?.dataset.filter ?? new URLSearchParams(location.search).get('filter') ?? '');
});
