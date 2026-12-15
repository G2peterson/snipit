/*
  WEBWALKER NETWORK COMPONENT v1.0
  One file, same copy on every WebWalker site.

  To use on a site:
    1. Put <div class="wwn" data-site="SITE-ID"></div> where it should appear (INFO page, top).
    2. Load this file: <script src="webwalker.js"></script>
  The site's own entry is hidden automatically.
  To leave the network, set active:false (or remove the div).
*/
(() => {
  const NETWORK = {
    company: {
      name: 'WebWalker',
      logo: 'webwalker.jpg',
      line: 'This site brought to you by',
      pitch: 'Want a site like this?',
      email: 'webwalker.world@gmail.com',
      phone: '+14472840664',
      phoneShow: '(447) 284-0664'
    },
    affiliates: [
      { id: 'find2flip', name: 'FindtoFlip', label: 'g2peterson.github.io/find2flip',
        url: 'https://g2peterson.github.io/find2flip/',
        icon: 'https://g2peterson.github.io/find2flip/logo.jpg',
        color: '#ff2d9b', active: true },
      { id: 'dieseldad', name: 'Diesel Dad Disposal', label: 'dieseldaddisposal.com',
        url: 'https://dieseldaddisposal.com',
        icon: 'dieseldad.jpg', color: '#FB6300', active: true }
    ]
  };

  const css = `
  .wwn{flex:none;display:flex;flex-direction:column;gap:10px;padding:12px;border:2px solid #00aaff;border-radius:18px;background:#02060b;box-shadow:0 0 16px rgba(0,170,255,.35);color:#f4fbff;font-family:inherit}
  .wwn-co{display:flex;align-items:center;gap:12px}
  .wwn-co img{width:72px;height:72px;border-radius:12px;flex:none;object-fit:cover}
  .wwn-co span{display:flex;flex-direction:column;gap:2px;min-width:0}
  .wwn-co small{font-size:12px;color:#91a5b4}
  .wwn-co b{font-size:24px;line-height:1;font-weight:700}
  .wwn-co i{font-style:normal;color:#21c7ff}
  .wwn-co em{font-style:normal;font-size:13px;color:#d89b22;font-weight:600}
  .wwn-acts{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
  .wwn-acts a{display:flex;align-items:center;justify-content:center;min-height:40px;border:1px solid #00aaff88;border-radius:10px;color:#a8e6ff;text-decoration:none;font-size:13px;font-weight:700;letter-spacing:.5px}
  .wwn-h{margin:2px 0 0;padding-top:8px;border-top:1px solid #00aaff44;font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#21c7ff}
  .wwn-list{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}
  .wwn-list::-webkit-scrollbar{display:none}
  .wwn-a{flex:0 0 auto;display:flex;align-items:center;gap:10px;min-height:52px;padding:6px 14px 6px 6px;border:1px solid #00aaff66;border-radius:14px;background:#07101a;color:#f4fbff;text-decoration:none}
  .wwn-a img,.wwn-a .wwn-badge{width:40px;height:40px;border-radius:10px;flex:none;object-fit:cover}
  .wwn-a .wwn-badge{display:grid;place-items:center;font-weight:800;font-size:15px;color:#111}
  .wwn-a b{font-size:15px;font-weight:600}`;

  const el = (tag, props = {}, kids = []) => {
    const n = Object.assign(document.createElement(tag), props);
    kids.forEach(k => n.append(k));
    return n;
  };
  const initials = name => name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();

  function badge(a) {
    const b = el('span', { className: 'wwn-badge', textContent: initials(a.name) });
    b.style.background = a.color || '#21c7ff';
    b.setAttribute('aria-hidden', 'true');
    return b;
  }

  function render(host) {
    const site = host.dataset.site;
    const c = NETWORK.company;

    const co = el('div', { className: 'wwn-co' }, [
      el('img', { src: c.logo, alt: 'WebWalker LLC logo' }),
      el('span', {}, [
        el('small', { textContent: c.line }),
        el('b', { innerHTML: 'Web<i>Walker</i>' }),
        el('em', { textContent: c.pitch })
      ])
    ]);
    const acts = el('div', { className: 'wwn-acts' }, [
      el('a', { href: 'tel:' + c.phone, textContent: 'CALL' }),
      el('a', { href: 'sms:' + c.phone, textContent: 'TEXT' }),
      el('a', { href: 'mailto:' + c.email + '?subject=' + encodeURIComponent('A site like ' + (document.title || 'yours')), textContent: 'EMAIL' })
    ]);
    host.append(co, acts);

    const list = NETWORK.affiliates.filter(a => a.active && a.id !== site);
    if (!list.length) return;
    host.append(el('p', { className: 'wwn-h', textContent: 'WebWalker Affiliates' }));
    const row = el('div', { className: 'wwn-list' });
    list.forEach(a => {
      const pic = a.icon ? el('img', { src: a.icon, alt: a.name + ' logo' }) : badge(a);
      if (a.icon) pic.onerror = () => pic.replaceWith(badge(a));
      const link = el('a', { className: 'wwn-a', href: a.url, target: '_blank', rel: 'noopener' }, [pic, el('b', { textContent: a.label })]);
      link.setAttribute('aria-label', a.name + ', ' + a.label);
      row.append(link);
    });
    host.append(row);
  }

  document.head.append(el('style', { textContent: css }));
  document.querySelectorAll('.wwn').forEach(render);
})();
