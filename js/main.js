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
  const page = [...document.querySelectorAll('.site-header, main, .site-footer')];
  let current = null;
  let opener = null;
  let pushed = false; // true when the open panel has its own history entry, so Back closes it

  function titleOf(slug) {
    return document.querySelector('template[data-project="' + slug + '"]').dataset.title;
  }

  function open(slug, mode) {
    const tpl = document.querySelector('template[data-project="' + slug + '"]');
    if (!tpl) return;
    if (!current) opener = document.activeElement;
    current = slug;
    body.replaceChildren(tpl.content.cloneNode(true));
    body.querySelectorAll('.carousel').forEach(initCarousel);
    const next = order[(order.indexOf(slug) + 1) % order.length];
    body.querySelectorAll('[data-next-title]').forEach((el) => { el.textContent = titleOf(next); });
    drawer.scrollTop = 0;
    panel.classList.add('is-open');
    page.forEach((el) => { el.inert = true; });
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => panel.classList.add('is-visible'));
    drawer.focus({ preventScroll: true });
    if (mode === 'push') { history.pushState({ panel: true }, '', '#' + slug); pushed = true; }
    if (mode === 'replace') history.replaceState(history.state, '', '#' + slug);
    document.title = tpl.dataset.title + ' — Sabina Mashkova';
  }

  function hide() {
    if (!current) return;
    current = null;
    panel.classList.remove('is-visible');
    page.forEach((el) => { el.inert = false; });
    document.body.classList.remove('is-locked');
    setTimeout(() => { if (!current) { panel.classList.remove('is-open'); body.replaceChildren(); } }, 250);
    document.title = 'Sabina Mashkova — Communication Designer';
    if (opener) opener.focus({ preventScroll: true });
  }

  function close() {
    if (!current) return;
    if (pushed) { pushed = false; history.back(); return; } // popstate hides the panel
    history.replaceState(null, '', location.pathname + location.search);
    hide();
  }

  // Prev / Next replace the address instead of adding history, so Back always returns to the grid.
  function step(d) {
    const i = order.indexOf(current);
    open(order[(i + d + order.length) % order.length], 'replace');
  }

  document.querySelectorAll('[data-open]').forEach((el) => {
    el.addEventListener('click', () => open(el.dataset.open, 'push'));
  });
  panel.querySelector('.panel__close').addEventListener('click', close);
  panel.querySelector('.panel__backdrop').addEventListener('click', close);
  panel.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-step]');
    if (btn) step(Number(btn.dataset.step));
  });
  document.addEventListener('keydown', (e) => {
    if (!current) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight' && !e.target.closest('.carousel__track')) step(1);
    if (e.key === 'ArrowLeft' && !e.target.closest('.carousel__track')) step(-1);
  });

  const fromHash = () => {
    const slug = location.hash.slice(1);
    if (order.includes(slug)) open(slug, null);
    else { pushed = false; hide(); }
  };
  window.addEventListener('popstate', fromHash);
  fromHash();
})();
