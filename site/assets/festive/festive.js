// Maison Matcha — Christmas season layer for the customer pages (home, /club, member card, gift voucher).
// Look: warm cream paper, red filigree band with a pink satin bow, fine red page frame, gold star dividers,
// holly sprigs with pink bows, red ornate member-card holder, red double-framed gift voucher. All drawings are original SVG.
// Active 1 Dec – 6 Jan (Lao time). Preview any day with ?xmas=1; hide with ?xmas=0.
(() => {
  const q = new URLSearchParams(location.search).get('xmas');
  const t = new Date(Date.now() + 7 * 3600e3); const mo = t.getUTCMonth() + 1; const dy = t.getUTCDate();
  if (q === '0' || (!(mo === 12 || (mo === 1 && dy <= 6)) && q !== '1')) return;
  document.documentElement.classList.add('xmas');
  const RED = '#9B2335', RED2 = '#7A1A29', CREAM = '#F6EADB', GOLD = '#C39A4E', PINK = '#EBA7AF', PINK2 = '#C9727F', LEAF = '#4E6B3A', LEAF2 = '#3B5530', BERRY = '#B3242F';
  const star = (x, y, r, fill = GOLD) => `<path d="M${x} ${y - r}C${x + r * .12} ${y - r * .25} ${x + r * .25} ${y - r * .12} ${x + r} ${y}C${x + r * .25} ${y + r * .12} ${x + r * .12} ${y + r * .25} ${x} ${y + r}C${x - r * .12} ${y + r * .25} ${x - r * .25} ${y + r * .12} ${x - r} ${y}C${x - r * .25} ${y - r * .12} ${x - r * .12} ${y - r * .25} ${x} ${y - r}Z" fill="${fill}"/>`;
  // satin bow, drawn around (0,0)
  const bow = (s = 1) => `<g transform="scale(${s})">
      <path d="M0 0C-8-16-34-24-40-10-44 0-34 10-20 8-10 6-4 3 0 0Z" fill="${PINK}" stroke="${PINK2}" stroke-width="1"/>
      <path d="M0 0C8-16 34-24 40-10 44 0 34 10 20 8 10 6 4 3 0 0Z" fill="${PINK}" stroke="${PINK2}" stroke-width="1"/>
      <path d="M-34-11C-26-14-12-8-3-1M34-11C26-14 12-8 3-1M-30 2C-22 3-10 2-3 0M30 2C22 3 10 2 3 0" stroke="${PINK2}" stroke-width=".9" fill="none" opacity=".75"/>
      <path d="M-2 3C-8 14-14 26-26 36L-18 37-20 44C-8 32-2 18 3 4Z" fill="${PINK}" stroke="${PINK2}" stroke-width="1"/>
      <path d="M2 3C8 14 13 25 24 34L16 35 18 42C7 30 1 17-3 4Z" fill="#E3959F" stroke="${PINK2}" stroke-width="1"/>
      <ellipse rx="6.5" ry="5.5" fill="#E3959F" stroke="${PINK2}" stroke-width="1"/><path d="M-3-2C-1-3 2-3 3-1" stroke="#F8D3D8" stroke-width="1.2" fill="none"/></g>`;
  const leaf = (x, y, a, s = 1, c = LEAF) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(${s})" d="M0 0C4-3 9-3 13-1 15-3 18-3 20-1 22-3 26-2 28 0 24 3 19 5 13 4 9 5 4 4 0 0Z" fill="${c}" stroke="${LEAF2}" stroke-width=".5"/>`;
  const berries = (x, y, s = 1) => [[0, 0, 3.2], [5, -2, 2.8], [2.5, 4, 2.6]].map(([dx, dy, r]) => `<circle cx="${x + dx * s}" cy="${y + dy * s}" r="${r * s}" fill="${BERRY}"/><circle cx="${x + dx * s - r * s * .35}" cy="${y + dy * s - r * s * .35}" r="${r * s * .3}" fill="#F3C3C0"/>`).join('');
  // holly garland with a pink bow in the middle (ornament under headings)
  const holly = (w = 200) => { const m = w / 2; let s = '';
    for (const k of [-1, 1]) { s += `<path d="M${m} 18C${m + k * w * .2} 16 ${m + k * w * .32} 24 ${m + k * w * .48} 14" stroke="${LEAF2}" stroke-width=".9" fill="none"/>`;
      for (let i = 0; i < 5; i++) { const x = m + k * (16 + i * w * .085); s += leaf(x, 17 + (i % 2 ? 2 : -2), k > 0 ? (i % 2 ? 25 : -30) : (i % 2 ? 155 : 210), .62 - i * .04, i % 2 ? LEAF : '#5F7F46'); }
      s += berries(m + k * w * .17, 21, .9) + berries(m + k * w * .36, 15, .75); }
    return `<svg class="x-holly" viewBox="0 0 ${w} 44" width="${w}" height="44" aria-hidden="true">${s}<g transform="translate(${m} 16)">${bow(.42)}</g></svg>`; };
  const divider = '<div class="x-div" aria-hidden="true"><i></i><svg viewBox="-9 -9 18 18" width="16" height="16">' + star(0, 0, 8) + '</svg><i></i></div>';

  // ── red filigree band with pink bow (top of every page)
  function bandSVG(W) {
    const H = 54; const n = Math.max(6, Math.round(W / 64)); const u = W / n;
    let fil = '';
    for (let i = 0; i < n; i++) { const c = (i + .5) * u; const r = u * .22;
      fil += `<g stroke="${CREAM}" stroke-width="1.05" fill="none" opacity=".88" stroke-linecap="round">
        <path d="M${c} 10C${c - r * 1.6} 10 ${c - r * 2} 24 ${c - r} 26C${c - r * .2} 27 ${c - r * .1} 20 ${c - r * .7} 19"/>
        <path d="M${c} 10C${c + r * 1.6} 10 ${c + r * 2} 24 ${c + r} 26C${c + r * .2} 27 ${c + r * .1} 20 ${c + r * .7} 19"/>
        <path d="M${c - u / 2} 34C${c - u / 2 + r} 26 ${c - r * .6} 30 ${c} 38C${c + r * .6} 30 ${c + u / 2 - r} 26 ${c + u / 2} 34"/>
        <path d="M${c} 14V32M${c - 4} 30L${c} 34 ${c + 4} 30"/></g><circle cx="${c}" cy="9" r="1.6" fill="${CREAM}"/>
        <circle cx="${c - u / 2}" cy="20" r="1.3" fill="${CREAM}" opacity=".8"/>`; }
    let edge = `M0 0H${W}V${H - 6}`; const k = Math.max(10, Math.round(W / 14)); const sw = W / k;
    for (let i = k - 1; i >= 0; i--) edge += `Q${(i + .5) * sw} ${H + 4} ${i * sw} ${H - 6}`; edge += 'Z';
    let dots = ''; for (let i = 0; i < k; i++) dots += `<circle cx="${(i + .5) * sw}" cy="${H + 7}" r="1.4" fill="${RED}"/>`;
    const mid = W / 2;
    return `<svg viewBox="0 0 ${W} ${H + 56}" width="${W}" height="${H + 56}" aria-hidden="true">
      <defs><linearGradient id="xRb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A82A3B"/><stop offset="1" stop-color="${RED2}"/></linearGradient></defs>
      <path d="${edge}" fill="url(#xRb)"/>${fil}<path d="M0 3H${W}M0 ${H - 9}H${W}" stroke="${CREAM}" stroke-width=".6" opacity=".55"/>${dots}
      ${star(W * .2, H + 24, 6)}${star(W * .8, H + 24, 6)}${star(W * .1, H + 18, 3.5)}${star(W * .9, H + 18, 3.5)}
      <g transform="translate(${mid} ${H - 18})">${bow(1)}</g></svg>`;
  }
  function mountBand(before) {
    if (!before) return; const el = document.createElement('div'); el.className = 'x-band';
    before.parentNode.insertBefore(el, before);
    const draw = () => { el.innerHTML = bandSVG(Math.round(el.clientWidth || innerWidth)); }; draw();
    let w = innerWidth; addEventListener('resize', () => { if (Math.abs(innerWidth - w) > 20) { w = innerWidth; draw(); } });
  }
  // fine red double frame around the page, with corner flourishes
  const corner = (rot) => `<svg class="x-corner" style="transform:rotate(${rot}deg)" viewBox="0 0 40 40" aria-hidden="true"><g stroke="${RED}" stroke-width="1" fill="none" stroke-linecap="round">
      <path d="M2 30C2 14 14 2 30 2"/><path d="M8 26C8 16 16 8 26 8"/><path d="M6 20C10 20 12 16 10 13 8 11 5 13 7 15"/><path d="M20 6C20 10 16 12 13 10 11 8 13 5 15 7"/></g>${star(14, 14, 3.4, GOLD)}</svg>`;
  function mountFrame() { const f = document.createElement('div'); f.className = 'x-pageframe'; f.innerHTML = '<i class="tl">' + corner(0) + '</i><i class="tr">' + corner(90) + '</i><i class="br">' + corner(180) + '</i><i class="bl">' + corner(270) + '</i>'; document.body.appendChild(f); }

  // ── member card holder: red ornate panel (double frame, pilasters, filigree, bowl & whisk with pink bow)
  function holderSVG(W, H) {
    const o = 12, i2 = 18, pw = 16; // frame insets, pilaster width
    const pil = (x) => `<g stroke="${CREAM}" stroke-width=".8" fill="none" opacity=".85">
        <rect x="${x}" y="${H * .2}" width="${pw}" height="${H * .62}"/><path d="M${x + 4} ${H * .2 + 6}V${H * .82 - 6}M${x + 8} ${H * .2 + 6}V${H * .82 - 6}M${x + 12} ${H * .2 + 6}V${H * .82 - 6}"/>
        <path d="M${x - 3} ${H * .2}H${x + pw + 3}M${x - 4} ${H * .2 - 5}H${x + pw + 4}M${x - 1} ${H * .2 - 5}C${x - 6} ${H * .2 - 12} ${x + 2} ${H * .2 - 16} ${x + 4} ${H * .2 - 10}M${x + pw + 1} ${H * .2 - 5}C${x + pw + 6} ${H * .2 - 12} ${x + pw - 2} ${H * .2 - 16} ${x + pw - 4} ${H * .2 - 10}"/>
        <path d="M${x - 3} ${H * .82}H${x + pw + 3}M${x - 5} ${H * .82 + 5}H${x + pw + 5}"/></g>`;
    const scroll = (k) => { const c = W / 2; return `<g stroke="${CREAM}" stroke-width="1" fill="none" opacity=".9" stroke-linecap="round">
        <path d="M${c + k * 62} ${o + 6}C${c + k * 80} ${o + 22} ${c + k * 110} ${o + 20} ${c + k * 118} ${o + 8}"/>
        <path d="M${c + k * 84} ${o + 16}C${c + k * 86} ${o + 28} ${c + k * 100} ${o + 30} ${c + k * 104} ${o + 22} ${c + k * 106} ${o + 16} ${c + k * 98} ${o + 14} ${c + k * 96} ${o + 20}"/>
        <path d="M${c + k * 120} ${o + 10}C${c + k * 134} ${o + 14} ${c + k * 140} ${o + 6} ${W / 2 + k * (W / 2 - o - 14)} ${o + 6}"/></g>`; };
    return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">
      <g fill="none" stroke="${CREAM}"><path d="M${W / 2 + 60} ${o}H${W - o}V${H - o}H${o}V${o}H${W / 2 - 60}" stroke-width="1.2" opacity=".9"/>
        <path d="M${W / 2 + 62} ${i2 + 4}H${W - i2}V${H - i2}H${i2}V${i2 + 4}H${W / 2 - 62}" stroke-width=".6" opacity=".6"/></g>
      ${scroll(-1)}${scroll(1)}${pil(o + 10)}${pil(W - o - 10 - pw)}
      ${star(W * .5, H * .31, 5, GOLD)}${star(W * .27, H * .42, 3.5, CREAM)}${star(W * .73, H * .42, 3.5, CREAM)}</svg>`;
  }
  const bowl = `<svg class="x-bowl" viewBox="0 0 150 70" aria-hidden="true">
      ${leaf(40, 58, 200, .7, '#5F7F46')}${leaf(34, 52, 230, .6)}${leaf(110, 58, -20, .7, '#5F7F46')}${leaf(116, 52, -50, .6)}${berries(36, 60, .8)}${berries(112, 60, .8)}
      <path d="M44 34H96C96 50 84 60 70 60 56 60 44 50 44 34Z" fill="#EFE3CF" stroke="#C9B48E" stroke-width="1"/><ellipse cx="70" cy="34" rx="26" ry="5" fill="#7E9A3E" stroke="#C9B48E" stroke-width="1"/>
      <path d="M50 44C60 48 80 48 90 44" stroke="#C9B48E" stroke-width=".8" fill="none"/>
      <g transform="translate(104 8)"><path d="M0 0H8V20H0Z" fill="#D9B97A" stroke="#A8874A" stroke-width=".8"/><path d="M-4 20C-6 34 0 46 4 48 8 46 14 34 12 20Z" fill="#E8D3A2" stroke="#A8874A" stroke-width=".8"/>
        <path d="M0 22C-1 32 2 42 4 46M4 22V46M8 22C9 32 6 42 4 46" stroke="#A8874A" stroke-width=".6" fill="none"/></g>
      <g transform="translate(70 58)">${bow(.42)}</g></svg>`;

  // ── gift voucher frame (red double line, corner flourishes)
  function voucherFrame(W, H) { const o = 7, i2 = 12;
    const cf = (x, y, sx, sy) => `<g transform="translate(${x} ${y}) scale(${sx} ${sy})" stroke="${RED}" stroke-width="1" fill="none" stroke-linecap="round"><path d="M0 26C0 12 12 0 26 0"/><path d="M6 30C4 20 10 12 18 12 24 12 26 18 22 21 19 23 16 20 18 18"/><path d="M30 6C20 4 12 10 12 18"/></g>`;
    return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><g fill="none" stroke="${RED}"><rect x="${o}" y="${o}" width="${W - 2 * o}" height="${H - 2 * o}" rx="3" stroke-width="1.3"/><rect x="${i2}" y="${i2}" width="${W - 2 * i2}" height="${H - 2 * i2}" rx="2" stroke-width=".6" opacity=".7"/></g>
      ${cf(16, 16, 1, 1)}${cf(W - 16, 16, -1, 1)}${cf(16, H - 16, 1, -1)}${cf(W - 16, H - 16, -1, -1)}
      <rect x="${W / 2 - 16}" y="0" width="32" height="14" fill="#FBF6EC"/>${star(W / 2, o, 7)}</svg>`; }
  const sideSprig = (flip) => `<svg class="x-side" viewBox="0 0 46 40" style="${flip ? 'transform:scaleX(-1)' : ''}" aria-hidden="true"><path d="M44 36C34 28 22 18 6 6" stroke="${LEAF2}" stroke-width=".9" fill="none"/>${leaf(34, 28, 230, .55, '#5F7F46')}${leaf(26, 22, 200, .5)}${leaf(18, 15, 230, .5, '#5F7F46')}${leaf(11, 10, 200, .42)}${berries(30, 31, .8)}</svg>`;

  const greet = '<div class="x-greet">Season’s Greetings</div><span class="x-greet-lo">ສຸກສັນວັນຄຣິສມາດ ແລະ ສະບາຍດີປີໃໝ່</span>';
  const page = document.body.classList.contains('member-page') ? 'member' : location.pathname.startsWith('/gift') ? 'gift' : document.querySelector('.club-hero') ? 'club' : (document.querySelector('.home-hero') ? 'home' : 'other');
  mountFrame();

  if (page === 'member') {
    const main = document.querySelector('.mp'); mountBand(main);
    const head = document.querySelector('.mp-head'); head.insertAdjacentHTML('afterbegin', greet); head.insertAdjacentHTML('beforeend', divider);
    const holder = document.querySelector('.kc-holder');
    if (holder) {
      const f = document.createElement('div'); f.className = 'x-frame'; holder.prepend(f);
      const draw = () => { f.innerHTML = holderSVG(holder.clientWidth, holder.clientHeight); }; draw();
      if (window.ResizeObserver) new ResizeObserver(draw).observe(holder);
      const foot = holder.querySelector('.kc-hfoot'); if (foot) foot.insertAdjacentHTML('beforebegin', `<div class="x-edition">— CHRISTMAS EDITION —<span>ສະບັບຄຣິສມາດ</span></div>${bowl}`);
    }
    const extra = document.getElementById('extra');
    if (extra) {
      const note = `<div class="x-note">${divider}<img src="/assets/festive/shop-stripe.webp" alt="Maison Matcha at Christmas" loading="lazy" width="900" height="1012"><div class="x-in">
        ${holly(180)}<b>Merry Christmas from Maison Matcha</b><p>A warm cup, a quiet moment — thank you for sharing your rituals with us this year.</p>
        <p class="lo">ຂອບໃຈທີ່ເປັນສ່ວນໜຶ່ງຂອງ Maison Matcha ໃນປີນີ້</p></div></div>`;
      const add = () => { if (!extra.querySelector('.x-note') && extra.children.length) extra.insertAdjacentHTML('afterbegin', note); };
      new MutationObserver(add).observe(extra, { childList: true }); add();
    }
  } else if (page === 'gift') {
    mountBand(document.querySelector('.wrap'));
    const brand = document.querySelector('.brand'); if (brand) brand.insertAdjacentHTML('afterend', divider);
    const stage = document.getElementById('stage');
    const dress = () => {
      const h1 = stage.querySelector('.intro h1'); if (h1 && !h1.querySelector('.x-side')) { h1.insertAdjacentHTML('afterbegin', sideSprig(false)); h1.insertAdjacentHTML('beforeend', sideSprig(true)); }
      const base = stage.querySelector('.base'); if (base && !base.querySelector('.x-boxline')) base.insertAdjacentHTML('afterbegin', `<i class="x-boxline"></i><svg class="x-boxstars" viewBox="0 0 190 140" aria-hidden="true">${star(34, 60, 6)}${star(156, 60, 6)}</svg>`);
      const card = stage.querySelector('.card'); if (card && !card.querySelector('.x-vframe')) {
        const f = document.createElement('div'); f.className = 'x-vframe'; card.prepend(f);
        const draw = () => { f.innerHTML = voucherFrame(card.clientWidth, card.clientHeight); }; draw();
        if (window.ResizeObserver) new ResizeObserver(draw).observe(card);
        const amt = card.querySelector('.amount-sub'); if (amt) amt.insertAdjacentHTML('afterend', `<div class="x-center">${holly(190)}</div>`);
      }
    };
    new MutationObserver(dress).observe(stage, { childList: true }); dress();
  } else if (page === 'club') {
    mountBand(document.querySelector('.site-head'));
    const hero = document.querySelector('.club-hero'); if (hero) hero.insertAdjacentHTML('afterbegin', greet + `<div class="x-center">${holly(190)}</div>`);
  } else if (page === 'home') {
    mountBand(document.querySelector('.site-head'));
    const hero = document.querySelector('.home-hero');
    if (hero) {
      hero.insertAdjacentHTML('afterbegin', `<div class="x-hgreet">${greet}${holly(190)}</div>`);
      hero.insertAdjacentHTML('afterend', `<section class="wrap"><a class="x-banner" href="/club"><img src="/assets/festive/join-club.webp" alt="Join the Club — register at maisonmatcha.live/club" loading="lazy" width="900" height="1012">
        <div class="x-in">${divider}<b>Join Matcha Club this Christmas</b><p>Free membership — buy 10 drinks, get 1 free.</p><p class="lo">ສະໝັກສະມາຊິກຟຣີ · ຊື້ຄົບ 10 ຈອກ ຮັບຟຣີ 1 ຈອກ</p><span class="x-tag">Join now · ສະໝັກເລີຍ ›</span></div></a></section>`);
    }
  }
})();
