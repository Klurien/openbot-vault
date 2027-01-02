// Site-wide chrome: favicon, extra nav links, decorative market tape.
(function () {
  'use strict';
  // favicon
  if (!document.querySelector('link[rel="icon"]')) {
    const l = document.createElement('link');
    l.rel = 'icon'; l.type = 'image/svg+xml'; l.href = 'favicon.svg';
    document.head.appendChild(l);
  }

  // nav links: Community + Upload
  const links = document.querySelector('.nav-links');
  if (links && !links.querySelector('[data-nav="community"]')) {
    const here = location.pathname.split('/').pop() || 'index.html';
    const mk = (href, label, key) => {
      const a = document.createElement('a');
      a.href = href; a.textContent = label; a.dataset.nav = key;
      if (here === href) a.classList.add('active');
      return a;
    };
    const comm = mk('community.html', 'Community', 'community');
    const up = mk('upload.html', 'Upload', 'upload');
    const don = mk('donate.html', '♥ Donate', 'donate');
    const cta = links.querySelector('.nav-cta');
    if (cta) { links.insertBefore(don, cta); links.insertBefore(up, don); links.insertBefore(comm, up); }
    else { links.appendChild(comm); links.appendChild(up); links.appendChild(don); }
  }

  // decorative symbol tape (no prices — branding only)
  const nav = document.querySelector('.site-nav');
  if (nav && !document.querySelector('.tape')) {
    const items = ['R_100','R_50','R_10','1HZ100V','1HZ50V','1HZ10V','1HZ300V','frxEURUSD','frxGBPUSD','RDBULL','RDBEAR','EVEN/ODD','RISE/FALL','OVER/UNDER','MATCHES/DIFFERS','ACCUMULATORS'];
    const group = () => items.map((x,i) => `<span><b>${x}</b> <i class="dot">●</i></span>`).join('');
    const tape = document.createElement('div');
    tape.className = 'tape';
    tape.setAttribute('aria-hidden', 'true');
    tape.innerHTML = `<div class="tape-track">${group()}${group()}</div>`;
    nav.insertAdjacentElement('afterend', tape);
  }
})();

// Pointer-tracked glow on cards (progressive enhancement)
document.addEventListener('pointermove', (e) => {
  const card = e.target.closest && e.target.closest('.cat-card,.product-card');
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
  card.style.setProperty('--my', (e.clientY - r.top) + 'px');
}, { passive: true });

// Mobile bottom tab bar (app-style primary navigation)
(function () {
  if (document.querySelector('.mobile-tabbar')) return;
  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const tabs = [
    { href: 'index.html', key: 'index', label: 'Home', icon: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>' },
    { href: 'library.html', key: 'library', label: 'Library', icon: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>' },
    { href: 'lab.html', key: 'lab', label: 'Lab', icon: '<path d="M9 3h6"/><path d="M10 3v6.5L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9.5V3"/><path d="M7.5 15h9"/>' },
    { href: 'community.html', key: 'community', label: 'Community', icon: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5 6-5s5.4 1.6 6 5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 15.2c2.6.3 4.3 1.8 4.8 4.8"/>' },
    { href: 'donate.html', key: 'donate', label: 'Donate', icon: '<path d="M12 20s-7-4.6-9.2-9C1.3 7.9 3 5 6 5c2 0 3.2 1.2 4 2.4C10.8 6.2 12 5 14 5c3 0 4.7 2.9 3.2 6C19 15.4 12 20 12 20Z"/>' }
  ];
  const bar = document.createElement('nav');
  bar.className = 'mobile-tabbar';
  bar.setAttribute('aria-label', 'Mobile navigation');
  bar.innerHTML = tabs.map(t => `
    <a href="${t.href}" class="mtab ${here === t.href ? 'active' : ''}" ${here === t.href ? 'aria-current="page"' : ''}>
      <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${t.icon}</svg>
      <span>${t.label}</span>
    </a>`).join('');
  document.body.appendChild(bar);
})();
