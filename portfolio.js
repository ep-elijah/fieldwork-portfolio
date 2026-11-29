const filters = document.querySelector('.filters');
if (filters) {
  filters.hidden = false;
  const buttons = [...filters.querySelectorAll('button')];
  const cards = [...document.querySelectorAll('.card')];
  const status = document.querySelector('#filter-result');
  filters.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-filter]');
    if (!button) return;
    const filter = button.dataset.filter;
    for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
    for (const card of cards) card.hidden = filter !== 'All' && card.dataset.category !== filter;
    const count = cards.filter((card) => !card.hidden).length;
    status.textContent = count + (count === 1 ? ' project shown' : ' projects shown');
  });
}

const viewer = document.querySelector('dialog');
if (viewer && typeof viewer.showModal === 'function') {
  const enlarged = viewer.querySelector('img');
  const caption = viewer.querySelector('#viewer-caption');
  let opener = null;
  for (const link of document.querySelectorAll('[data-enlarge]')) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      const original = link.querySelector('img');
      enlarged.src = original.src;
      enlarged.alt = original.alt;
      caption.textContent = link.closest('figure').querySelector('figcaption').textContent;
      viewer.showModal();
    });
  }
  viewer.addEventListener('close', () => opener?.focus());
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
}
