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
  const links = [...document.querySelectorAll('[data-enlarge]')];
  const controls = document.createElement('div');
  controls.className = 'viewer-controls';
  controls.innerHTML = '<button type="button">Previous</button><span aria-live="polite"></span><button type="button">Next</button>';
  viewer.append(controls);
  const [previous, counter, next] = controls.children;
  controls.hidden = links.length < 2;
  let opener = null;
  let current = 0;

  function showPhoto(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    const original = link.querySelector('img');
    enlarged.src = link.href;
    enlarged.alt = original.alt;
    enlarged.width = original.width ? Number(original.getAttribute('width')) : 0;
    enlarged.height = original.height ? Number(original.getAttribute('height')) : 0;
    caption.textContent = link.closest('figure').querySelector('figcaption').textContent;
    counter.textContent = `${current + 1} / ${links.length}`;
  }

  previous.addEventListener('click', () => showPhoto(current - 1));
  next.addEventListener('click', () => showPhoto(current + 1));
  viewer.addEventListener('keydown', (event) => {
    if (links.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    showPhoto(current + (event.key === 'ArrowLeft' ? -1 : 1));
  });

  for (const [index, link] of links.entries()) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      showPhoto(index);
      viewer.showModal();
    });
  }
  viewer.addEventListener('close', () => opener?.focus());
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
}
