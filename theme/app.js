(() => {
  const $ = (s, r = document) => r.querySelector(s); const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const up = document.body.dataset.up; const root = document.documentElement;
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window */ } } };

  $('.theme').onclick = () => { root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; store.set('theme', root.dataset.theme); };

  // Sections drawer on small screens
  const side = $('.side'); const menu = $('.menu'); const shade = $('.shade');
  const drawer = (open) => { side.classList.toggle('open', open); shade.hidden = !open; menu.setAttribute('aria-expanded', open); };
  if (menu) { menu.onclick = () => drawer(!side.classList.contains('open')); shade.onclick = () => drawer(false); }
  const here = $$('.side a[aria-current]').pop(); if (here && here.offsetTop > side.clientHeight - 80) side.scrollTop = here.offsetTop - side.clientHeight / 2;
  // A link to a topic opens it
  const reveal = () => { const d = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (d?.tagName === 'DETAILS') { d.open = true; d.scrollIntoView(); } };
  addEventListener('hashchange', reveal); reveal();

  // Java or Python: one choice for every note
  const pick = (lang) => $$('.code.tabs').forEach((c) => {
    if (!$(`[role=tab][data-lang="${lang}"]`, c)) return;
    $$('[role=tab]', c).forEach((b) => b.setAttribute('aria-selected', b.dataset.lang === lang));
    $$('[role=tabpanel]', c).forEach((p) => { p.hidden = p.dataset.lang !== lang; });
  });
  if (store.get('lang')) pick(store.get('lang'));

  // Picture viewer
  const viewer = $('.viewer'); const stage = $('.stage'); const big = $('.stage img');
  const closeOutside = (d) => d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
  closeOutside(viewer); $('.close').onclick = () => viewer.close();
  big.onclick = () => stage.classList.toggle('actual');

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[role=tab], .copy, .zoom'); if (!t) return;
    if (t.matches('.zoom')) { big.src = t.dataset.full; big.alt = $('img', t).alt; stage.classList.remove('actual'); viewer.showModal(); return; }
    if (t.matches('.copy')) {
      const box = t.closest('.code'); const pre = $('[role=tabpanel]:not([hidden]) code', box) || $('code', box);
      navigator.clipboard?.writeText(pre.textContent).then(() => { t.textContent = 'Copied'; setTimeout(() => { t.textContent = 'Copy'; }, 1400); }, () => {}); return;
    }
    pick(t.dataset.lang); store.set('lang', t.dataset.lang);
  });

  // Search. The index loads on first use.
  const dlg = $('.search'); const input = $('.search input'); const box = $('.results'); closeOutside(dlg);
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const mark = (s, words) => esc(s).replace(new RegExp(`(${words.map((w) => esc(w).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi'), '<mark>$1</mark>');
  const openSearch = () => {
    dlg.showModal(); input.select();
    if (!window.SEARCH) { const s = document.createElement('script'); s.src = `${up}assets/search-index.js`; s.onload = run; document.head.append(s); }
  };
  const run = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter((w) => w.length > 1);
    if (!words.length || !window.SEARCH) { box.innerHTML = ''; return; }
    const hits = window.SEARCH.map((n) => {
      let score = 0; const t = n.t.toLowerCase(); const g = n.g.toLowerCase(); const b = n.b.toLowerCase();
      for (const w of words) { const c = b.split(w).length - 1; const s = (t.includes(w) ? 60 : 0) + (g.includes(w) ? 20 : 0) + Math.min(c, 15); if (!s) return null; score += s; }
      return { n, score, at: b.indexOf(words[0]) };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 20);
    box.innerHTML = hits.length ? hits.map(({ n, at }) => { const from = Math.max(0, at - 50); return `<a href="${up}${n.u}"><b>${mark(n.t, words)}</b><small>${esc(n.k)} / ${esc(n.s)}</small><span>${from ? '… ' : ''}${mark(n.b.slice(from, from + 150), words)} …</span></a>`; }).join('') : '<p>Nothing found. Try one word.</p>';
  };
  $('.search-open').onclick = openSearch; input.oninput = run;
  dlg.addEventListener('keydown', (e) => {
    const all = $$('a', box); const i = all.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); (all[i + 1] || all[0])?.focus(); } else if (e.key === 'ArrowUp') { e.preventDefault(); (i > 0 ? all[i - 1] : input).focus(); } else if (e.key === 'Enter' && document.activeElement === input) all[0]?.click();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && side?.classList.contains('open')) drawer(false);
    if (dlg.open || viewer.open || e.target.matches('input, textarea')) return;
    if (e.key === '/' || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); openSearch(); }
  });

  // Highlight the part of the note on screen
  const toc = $$('.toc a');
  if (toc.length) {
    const heads = toc.map((a) => document.getElementById(a.hash.slice(1)));
    const spy = () => { let k = 0; heads.forEach((h, i) => { if (h.getBoundingClientRect().top < 140) k = i; }); toc.forEach((a, i) => a.classList.toggle('on', i === k)); };
    addEventListener('scroll', spy, { passive: true }); spy();
  }

  // Revision
  const openAll = $('.open-all');
  if (openAll) {
    openAll.onclick = () => { const open = openAll.textContent === 'Open all'; $$('.card').forEach((c) => { c.open = open; }); openAll.textContent = open ? 'Close all' : 'Open all'; };
    const quiz = $('.quiz'); let deck = []; let at = 0;
    const show = () => {
      const { q, title } = deck[at]; const copy = q.cloneNode(true); copy.open = false;
      $('.quiz-count').textContent = `${at + 1} of ${deck.length} · ${title}`; $('.quiz-card').replaceChildren(copy);
      $('.quiz-next').textContent = at + 1 === deck.length ? 'Start again' : 'Next question';
    };
    const start = () => {
      deck = $$('.card').flatMap((c) => $$('.q', c).map((q) => ({ q, title: c.dataset.title })));
      for (let i = deck.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [deck[i], deck[j]] = [deck[j], deck[i]]; }
      at = 0; show();
    };
    const mode = (on) => { quiz.hidden = !on; $('.cards').hidden = on; $('.tools').hidden = on; };
    $('.quiz-start').onclick = () => { start(); mode(true); $('.quiz-card summary').focus(); };
    $('.quiz-stop').onclick = () => mode(false);
    $('.quiz-next').onclick = () => { if (++at === deck.length) start(); else show(); $('.quiz-card summary').focus(); };
  }
  addEventListener('beforeprint', () => $$('details').forEach((d) => { d.open = true; }));
})();
