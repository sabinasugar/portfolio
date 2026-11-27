(function () {
  // Live local time in the header, always Belgrade time.
  const clocks = document.querySelectorAll('[data-clock]');
  if (clocks.length) {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Belgrade', hour: '2-digit', minute: '2-digit' });
    const tick = () => clocks.forEach((el) => { el.textContent = fmt.format(new Date()); });
    tick();
    setInterval(tick, 30000);
  }

  // Instagram carousels: counter and dots follow the scroll position.
  function initCarousel(root) {
    const track = root.querySelector('.carousel__track');
    const slides = [...track.children];
    const count = root.querySelector('.carousel__count');
    const dots = root.querySelector('.carousel__dots');
    dots.innerHTML = slides.map(() => '<span></span>').join('');
    const update = () => {
      const x = track.scrollLeft;
      let i = slides.findIndex((s) => s.offsetLeft + s.offsetWidth / 2 > x);
      if (x > 0 && x + track.clientWidth >= track.scrollWidth - 2) i = slides.length - 1;
      i = Math.max(0, i);
      count.textContent = i + 1 + '/' + slides.length;
      [...dots.children].forEach((d, k) => d.classList.toggle('is-active', k === i));
    };
    track.addEventListener('scroll', update, { passive: true });
    track.querySelectorAll('img').forEach((img) => img.addEventListener('load', update));
    update();
  }

  // Filters on the work grid.
  const grid = document.querySelector('.grid');
  const filterButtons = document.querySelectorAll('.filters button');
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      grid.querySelectorAll('.card').forEach((card) => {
        card.hidden = f !== 'all' && !card.dataset.cat.split(' ').includes(f);
      });
    });
  });

  // Project panel: opens over the grid, every project has its own #address.
  const panel = document.querySelector('.panel');
  if (!panel) return;
  const body = panel.querySelector('.panel__body');
  const drawer = panel.querySelector('.panel__drawer');
  const order = [...document.querySelectorAll('template[data-project]')].map((t) => t.dataset.project);
  let current = null;
  let opener = null;

  function open(slug, push) {
    const tpl = document.querySelector('template[data-project="' + slug + '"]');
    if (!tpl) return;
    if (!current) opener = document.activeElement;
    current = slug;
    body.replaceChildren(tpl.content.cloneNode(true));
    body.querySelectorAll('.carousel').forEach(initCarousel);
    drawer.scrollTop = 0;
    panel.classList.add('is-open');
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => panel.classList.add('is-visible'));
    drawer.focus({ preventScroll: true });
    if (push) history.pushState(null, '', '#' + slug);
    document.title = tpl.dataset.title + ' — Sabina Mashkova';
  }

  function close(push) {
    if (!current) return;
    current = null;
    panel.classList.remove('is-visible');
    document.body.classList.remove('is-locked');
    setTimeout(() => { if (!current) { panel.classList.remove('is-open'); body.replaceChildren(); } }, 250);
    if (push) history.pushState(null, '', location.pathname);
    document.title = 'Sabina Mashkova — Communication Designer';
    if (opener) opener.focus({ preventScroll: true });
  }

  function step(d) {
    const i = order.indexOf(current);
    open(order[(i + d + order.length) % order.length], true);
  }

  document.querySelectorAll('[data-open]').forEach((el) => {
    el.addEventListener('click', () => open(el.dataset.open, true));
  });
  panel.querySelector('.panel__close').addEventListener('click', () => close(true));
  panel.querySelector('.panel__backdrop').addEventListener('click', () => close(true));
  panel.querySelector('[data-step="-1"]').addEventListener('click', () => step(-1));
  panel.querySelector('[data-step="1"]').addEventListener('click', () => step(1));
  document.addEventListener('keydown', (e) => {
    if (!current) return;
    if (e.key === 'Escape') close(true);
    if (e.key === 'ArrowRight' && !e.target.closest('.carousel__track')) step(1);
    if (e.key === 'ArrowLeft' && !e.target.closest('.carousel__track')) step(-1);
  });

  const fromHash = () => {
    const slug = location.hash.slice(1);
    if (order.includes(slug)) open(slug, false);
    else close(false);
  };
  window.addEventListener('popstate', fromHash);
  fromHash();
})();
