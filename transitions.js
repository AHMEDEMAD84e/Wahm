(function () {
  const tabs = [...document.querySelectorAll('[data-tab]')];
  const views = [...document.querySelectorAll('[data-view]')];
  const line = document.querySelector('.tab-line');
  const names = tabs.map((t) => t.dataset.tab);
  let last = 0;

  function moveLine() {
    const a = document.querySelector('.tabs a.active');
    if (!a) return;
    line.style.width = a.offsetWidth + 'px';
    line.style.transform = `translateX(${a.offsetLeft}px)`;
  }

  function show() {
    if (!views.length) return; // صفحة السلة
    const hash = location.hash.slice(1);
    const name = names.includes(hash) ? hash : 'women';
    const index = names.indexOf(name);
    document.documentElement.style.setProperty('--from', index < last ? '-28px' : '28px');
    last = index;
    views.forEach((v) => {
      v.hidden = v.dataset.view !== name;
      v.classList.remove('view-in');
      if (!v.hidden) {
        void v.offsetWidth; // إعادة تشغيل الأنميشن
        v.classList.add('view-in');
      }
    });
    tabs.forEach((t) => {
      const on = t.dataset.tab === name;
      t.classList.toggle('active', on);
      if (on) t.setAttribute('aria-current', 'page');
      else t.removeAttribute('aria-current');
    });
    moveLine();
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  window.addEventListener('hashchange', show);
  window.addEventListener('resize', moveLine);
  document.fonts.ready.then(moveLine);
  show();
})();
