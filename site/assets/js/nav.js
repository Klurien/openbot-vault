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
