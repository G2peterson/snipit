/* Snip It Salon & Spa — site settings + horizon-scroll navigation
   EDIT THE SALON BLOCK BELOW with the real details. Everything on the
   site (phone links, book buttons, prices, hours) fills in from it. */

const SALON = {
  name: 'Snip It Salon & Spa',
  phone: '', // digits only, e.g. '2165550123'
  phoneShow: 'Phone number to be added',
  address: 'Address to be added',
  mapQuery: '', // e.g. 'Snip It Salon and Spa, Solon OH'
  hours: 'Hours to be added',
  bookingUrl: '', // Square / Vagaro / Booksy link if she has one
  social: 'Instagram and Facebook links to be added',
  prices: { // starting prices; '' shows "Ask"
    womens:'', mens:'', kids:'', color:'', highlights:'', vivid:'', blowout:'', updo:'',
    facial:'', brows:'', browtint:'', lashlift:'', lashext:'', wax:'', mani:'', pedi:''
  }
};

/* ---------- fill the page from SALON ---------- */
(() => {
  const set = (sel, fn) => document.querySelectorAll(sel).forEach(fn);
  const fills = { ...SALON, year: new Date().getFullYear() };
  set('[data-fill]', el => { el.textContent = fills[el.dataset.fill] ?? ''; });
  set('[data-price]', el => {
    const p = SALON.prices[el.dataset.price];
    el.textContent = p ? (String(p).startsWith('$') ? p : '$' + p + '+') : 'Ask';
  });

  const tel = SALON.phone ? 'tel:' + SALON.phone : '';
  const links = {
    tel,
    sms: SALON.phone ? 'sms:' + SALON.phone : '',
    map: SALON.mapQuery ? 'https://maps.google.com/?q=' + encodeURIComponent(SALON.mapQuery) : '',
    book: SALON.bookingUrl || tel
  };
  set('[data-href]', a => {
    const url = links[a.dataset.href];
    if (url) {
      a.href = url;
      if (url.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
    } else {
      a.addEventListener('click', e => { e.preventDefault(); toast('Coming soon: details being added'); });
    }
  });
})();

/* ---------- horizon scroll: tabs, dots, swipe, keys ---------- */
(() => {
  const track = document.getElementById('track');
  const panels = [...track.querySelectorAll('.panel')];
  const tabs = [...document.querySelectorAll('.tabs button')];
  const dots = [...document.querySelectorAll('.dots i')];
  const HOME = panels.findIndex(p => p.id === 'home');
  let current = -1;

  const go = (i, smooth = true) => {
    i = Math.max(0, Math.min(panels.length - 1, i));
    track.scrollTo({ left: i * track.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
  };
  const mark = i => {
    if (i === current) return;
    current = i;
    tabs.forEach((t, n) => { t.classList.toggle('on', n === i); t.setAttribute('aria-current', n === i ? 'page' : 'false'); });
    dots.forEach((d, n) => d.classList.toggle('on', n === i));
    const id = panels[i].id;
    if (location.hash.slice(1) !== id) history.replaceState(null, '', id === 'home' ? location.pathname : '#' + id);
  };

  tabs.forEach(t => t.addEventListener('click', () => go(panels.findIndex(p => p.id === t.dataset.go))));
  track.addEventListener('scroll', () => mark(Math.round(track.scrollLeft / track.clientWidth)), { passive: true });
  addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') go(current + 1);
    if (e.key === 'ArrowLeft') go(current - 1);
  });
  addEventListener('resize', () => go(current, false));

  // open on Home (or the page in the link, e.g. .../#spa)
  const start = panels.findIndex(p => p.id === location.hash.slice(1));
  const first = start >= 0 ? start : HOME;
  requestAnimationFrame(() => { go(first, false); mark(first); });
})();

/* ---------- small message bubble ---------- */
function toast(msg) {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.style.cssText = 'position:fixed;left:50%;bottom:120px;transform:translateX(-50%);background:#f3e8cc;color:#262c14;padding:10px 16px;border-radius:12px;font:700 14px Lato,sans-serif;z-index:9;transition:opacity .3s;pointer-events:none';
    document.body.append(t);
  }
  t.textContent = msg;
  t.style.opacity = 1;
  clearTimeout(t._h);
  t._h = setTimeout(() => { t.style.opacity = 0; }, 2000);
}
