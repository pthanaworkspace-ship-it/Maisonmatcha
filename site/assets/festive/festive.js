// Maison Matcha — Christmas season layer for the customer pages (home, member card, gift voucher).
// Active 1 Dec – 6 Jan (Lao time). Preview any day with ?xmas=1; hide with ?xmas=0.
// Drawings are original SVG: scalloped valance with tassels, hanging stars & streamers, invitation frame, berry sprig.
(() => {
  const q = new URLSearchParams(location.search).get('xmas');
  const t = new Date(Date.now() + 7 * 3600e3); const mo = t.getUTCMonth() + 1; const dy = t.getUTCDate();
  if (q === '0' || (!(mo === 12 || (mo === 1 && dy <= 6)) && q !== '1')) return;
  document.documentElement.classList.add('xmas');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const BERRY = '#7A2230', BERRY2 = '#5C1824', GOLD = '#C2A061', GOLD2 = '#E3CC94', SKY = '#A9C3DD', PINE = '#2E4A30';
  const star4 = (x, y, r, fill) => `<path d="M${x} ${y - r}L${x + r * .28} ${y - r * .28} ${x + r} ${y} ${x + r * .28} ${y + r * .28} ${x} ${y + r} ${x - r * .28} ${y + r * .28} ${x - r} ${y} ${x - r * .28} ${y - r * .28}Z" fill="${fill}"/>`;
  const star8 = (x, y, r, fill) => { let p = ''; for (let i = 0; i < 16; i++) { const a = -Math.PI / 2 + i * Math.PI / 8; const rr = i % 2 ? r * .45 : r; p += `${i ? 'L' : 'M'}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`; } let lines = ''; for (let i = 0; i < 8; i++) { const a = -Math.PI / 2 + i * Math.PI / 4; lines += `M${x} ${y}L${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}`; } return `<path d="${p}Z" fill="${fill}"/><path d="${lines}" stroke="rgba(0,0,0,.18)" stroke-width=".6"/>`; };
  const bow = (cx, cy, s, c1, c2, edge) => `<g transform="translate(${cx} ${cy}) scale(${s})">
      <path d="M0 0C-12-20-40-22-38-6-36 8-14 6 0 0Z" fill="${c1}" stroke="${edge}" stroke-width=".8"/>
      <path d="M0 0C12-20 40-22 38-6 36 8 14 6 0 0Z" fill="${c1}" stroke="${edge}" stroke-width=".8"/>
      <path d="M-26-10C-18-12-8-6 0 0M26-10C18-12 8-6 0 0" stroke="${c2}" stroke-width="1.2" fill="none" opacity=".8"/>
      <path d="M-3 2-16 36-8 31-3 39 3 3Z" fill="${c1}" stroke="${edge}" stroke-width=".8"/>
      <path d="M3 2 15 34 8 30 3 38-2 3Z" fill="${c2}" stroke="${edge}" stroke-width=".8"/>
      <ellipse rx="6" ry="5.2" fill="${c2}" stroke="${edge}" stroke-width="1"/></g>`;
  const tassel = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0-4V3" stroke="${GOLD}" stroke-width="1.2"/><circle cy="5" r="3.2" fill="${GOLD}"/>
      <path d="M-3 8H3L6 24H-6Z" fill="${GOLD2}" stroke="${GOLD}" stroke-width=".7"/><path d="M-3.5 10V23M-1.2 10V24M1.2 10V24M3.5 10V23" stroke="${GOLD}" stroke-width=".6"/>
      <rect x="-3.6" y="8" width="7.2" height="2.4" rx="1" fill="${GOLD}"/></g>`;

  // ── valance: 'harlequin' (sky diamonds, gold stars, burgundy bow) or 'stripe' (red & cream, green ribbon)
  function valanceSVG(W, kind) {
    const H = 64; const n = Math.max(5, Math.round(W / 46)); const s = W / n; const d = 12;
    let edge = `M0 0H${W}V${H - d}`; for (let i = n - 1; i >= 0; i--) edge += `Q${(i + .5) * s} ${H + d * .6} ${i * s} ${H - d}`; edge += 'Z';
    let trim = `M${W} ${H - d}`; for (let i = n - 1; i >= 0; i--) trim += `Q${(i + .5) * s} ${H + d * .6} ${i * s} ${H - d}`;
    const tips = []; for (let i = 0; i < n; i++) tips.push((i + .5) * s);
    const mid = W / 2; const tas = tips.filter((x) => Math.abs(x - mid) > s * 1.6).filter((_, i) => i % 1 === 0);
    let fill; let deco = '';
    if (kind === 'stripe') {
      fill = `<pattern id="xP" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#F6EFE4"/><rect x="2" width="6" height="10" fill="#C4332E"/><rect x="11" width="2.4" height="10" fill="#D9645C"/></pattern>`;
      deco = `<path d="M${mid - 6} 30C${mid - W * .18} 52 ${mid - W * .32} 18 ${W * .06} 40" stroke="#5E7A4A" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M${mid + 6} 30C${mid + W * .18} 52 ${mid + W * .32} 18 ${W * .94} 40" stroke="#5E7A4A" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M${mid - 6} 30C${mid - W * .18} 52 ${mid - W * .32} 18 ${W * .06} 40" stroke="#D7E0C8" stroke-width="1" stroke-dasharray="3 3" fill="none"/><path d="M${mid + 6} 30C${mid + W * .18} 52 ${mid + W * .32} 18 ${W * .94} 40" stroke="#D7E0C8" stroke-width="1" stroke-dasharray="3 3" fill="none"/>
        ${bow(mid, 26, .82, '#5E7A4A', '#4A6339', '#D7E0C8')}`;
    } else {
      fill = `<pattern id="xP" width="34" height="44" patternUnits="userSpaceOnUse"><rect width="34" height="44" fill="#F8F5EE"/><path d="M17 0L34 22 17 44 0 22Z" fill="${SKY}" opacity=".85"/>${star4(0, 0, 4.5, GOLD)}${star4(34, 44, 4.5, GOLD)}${star4(0, 44, 3.4, GOLD)}${star4(34, 0, 3.4, GOLD)}</pattern>`;
      const scroll = (dir) => { const k = dir; return `<path d="M${mid + k * 14} 30C${mid + k * W * .12} 46 ${mid + k * W * .2} 44 ${mid + k * W * .26} 34C${mid + k * W * .3} 26 ${mid + k * W * .34} 30 ${mid + k * W * .33} 36" stroke="${BERRY}" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="${mid + k * W * .33}" cy="37" r="3" fill="${BERRY}"/>
        <path d="M${mid + k * W * .26} 34C${mid + k * W * .34} 52 ${mid + k * W * .4} 44 ${mid + k * W * .44} 38" stroke="${BERRY}" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="${mid + k * W * .445}" cy="37.5" r="2.4" fill="${BERRY}"/>`; };
      deco = scroll(-1) + scroll(1) + bow(mid, 24, .9, BERRY, BERRY2, '#B04556');
    }
    return `<svg viewBox="0 0 ${W} ${H + 26}" preserveAspectRatio="none" aria-hidden="true"><defs>${fill}<clipPath id="xC"><path d="${edge}"/></clipPath></defs>
      <rect width="${W}" height="${H + d}" fill="url(#xP)" clip-path="url(#xC)"/>
      <path d="${trim}" stroke="${kind === 'stripe' ? '#5E7A4A' : BERRY}" stroke-width="${kind === 'stripe' ? 3.5 : 1.6}" fill="none"/>
      <path d="M0 1.5H${W}" stroke="${kind === 'stripe' ? '#5E7A4A' : BERRY}" stroke-width="2"/>
      ${deco}${tas.map((x) => tassel(x, H + d * .55 - 2)).join('')}</svg>`;
  }
  function mountValance(kind, before) {
    const el = document.createElement('div'); el.className = 'x-valance';
    const draw = () => { el.innerHTML = valanceSVG(Math.round(el.clientWidth || innerWidth), kind); };
    before.parentNode.insertBefore(el, before); draw();
    let w = innerWidth; addEventListener('resize', () => { if (Math.abs(innerWidth - w) > 20) { w = innerWidth; draw(); } });
    el.style.setProperty('--x-vh', '90px');
    return el;
  }

  // ── garland: two hanging 8-point stars + crepe streamers + bead string (edges only, text stays clear)
  function garlandSVG(W) {
    const bead = (x0, y0, x1, y1, sag, cols) => { let o = `<path d="M${x0} ${y0}Q${(x0 + x1) / 2} ${Math.max(y0, y1) + sag} ${x1} ${y1}" stroke="#8B6B4A" stroke-width=".7" fill="none"/>`;
      for (let i = 1; i < 12; i++) { const u = i / 12; const x = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * (x0 + x1) / 2 + u * u * x1; const y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * (Math.max(y0, y1) + sag) + u * u * y1; o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 3 ? 2.6 : 3.4}" fill="${cols[i % cols.length]}"/>`; } return o; };
    const crepe = (x0, y0, x1, y1, sag, c1, c2) => `<path d="M${x0} ${y0}Q${(x0 + x1) / 2} ${Math.max(y0, y1) + sag} ${x1} ${y1}" stroke="${c1}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M${x0} ${y0}Q${(x0 + x1) / 2} ${Math.max(y0, y1) + sag} ${x1} ${y1}" stroke="${c2}" stroke-width="6" fill="none" stroke-dasharray="5 7" stroke-linecap="round"/>`;
    const hang = (x, len, r, cls) => `<g class="x-sway ${cls}" style="transform-origin:${x}px 0px"><path d="M${x} 0V${len}" stroke="${BERRY}" stroke-width=".8"/>${star8(x, len + r, r, BERRY)}</g>`;
    return `<svg viewBox="0 0 ${W} 150" aria-hidden="true">
      ${crepe(-10, 6, W * .34, 4, 44, SKY, '#D7E3EF')}${crepe(W * .66, 4, W + 10, 6, 44, BERRY, '#9A3545')}
      ${bead(-6, 2, W * .28, 0, 30, ['#B8453A', '#2E5E3E', '#E8B7B0', '#A9C3DD', '#8B6B4A'])}${bead(W * .72, 0, W + 6, 2, 30, ['#2E5E3E', '#E8B7B0', '#B8453A', '#A9C3DD', '#8B6B4A'])}
      ${hang(W * .07, 46, 17, 'a')}${hang(W * .93, 58, 19, 'b')}</svg>`;
  }
  function mountGarland(host) {
    if (!host) return; host.style.position = host.style.position || 'relative';
    const g = document.createElement('div'); g.className = 'x-garland'; host.prepend(g);
    const draw = () => { g.innerHTML = garlandSVG(Math.round(g.clientWidth || innerWidth)); }; draw();
    let w = innerWidth; addEventListener('resize', () => { if (Math.abs(innerWidth - w) > 20) { w = innerWidth; draw(); } });
  }

  // ── invitation frame for the member card holder (double line, notched corners, sparkles)
  function frameSVG(W, H) {
    const i = 12, j = 17, n = 9; // outer inset, inner inset, corner notch
    const rect = (k, nn) => `M${k + nn} ${k}H${W - k - nn}A${nn} ${nn} 0 0 0 ${W - k} ${k + nn}V${H - k - nn}A${nn} ${nn} 0 0 0 ${W - k - nn} ${H - k}H${k + nn}A${nn} ${nn} 0 0 0 ${k} ${H - k - nn}V${k + nn}A${nn} ${nn} 0 0 0 ${k + nn} ${k}Z`;
    const sp = [[.16, .34, 6], [.84, .30, 5], [.12, .52, 3.5], [.88, .55, 4.5], [.2, .2, 3], [.78, .18, 3.2], [.1, .7, 4], [.9, .74, 3.4]];
    const dots = [[.22, .42], [.8, .44], [.15, .62], [.86, .64], [.24, .27], [.74, .26]];
    return `<svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><g fill="none" stroke="rgba(244,238,223,.75)">
        <path d="${rect(i, n)}" stroke-width="1"/><path d="${rect(j, 4)}" stroke-width=".6" opacity=".7"/></g>
      ${sp.map(([x, y, r]) => star4(W * x, H * y, r, 'rgba(244,238,223,.85)')).join('')}
      ${dots.map(([x, y]) => `<circle cx="${W * x}" cy="${H * y}" r="1.6" fill="none" stroke="rgba(244,238,223,.7)" stroke-width=".7"/>`).join('')}</svg>`;
  }
  const sprig = `<svg class="x-sprig" viewBox="0 0 118 96" aria-hidden="true"><g stroke="#1A3A26" stroke-width="1.1" stroke-linecap="round" fill="none">
      <path d="M116 6C96 20 78 34 52 62"/>${[[104, 15], [96, 21], [88, 27], [80, 34], [72, 41], [64, 49]].map(([x, y], k) => `<path d="M${x} ${y}l-10 -4M${x} ${y}l-3 10M${x - 3} ${y + 2}l-11 2" stroke="${k % 2 ? '#2F6B45' : '#3B7D54'}" stroke-width="1.6"/>`).join('')}
      <path d="M90 30C84 44 74 56 70 76" stroke="#5A3A2A" stroke-width="1"/></g>
      <g stroke="#3A0E15" stroke-width=".6">${[[70, 77, 5.2], [78, 72, 4.6], [64, 70, 4.2], [74, 84, 4.4], [84, 64, 3.8], [60, 80, 3.6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#B21F2D"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .28}" fill="#F4C9C4" stroke="none" opacity=".8"/>`).join('')}</g></svg>`;

  // ── snow (soft white flakes; light and pauses when hidden)
  function snow() {
    if (reduce) return; const c = document.createElement('canvas'); c.className = 'x-snow'; document.body.prepend(c);
    const x = c.getContext('2d'); let W = 0; let H = 0; const dpr = Math.min(2, devicePixelRatio || 1);
    const size = () => { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }; size(); addEventListener('resize', size);
    const fl = Array.from({ length: 44 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: .9 + Math.random() * 2.3, s: .2 + Math.random() * .45, w: Math.random() * 6.3, a: .55 + Math.random() * .4 }));
    const tick = () => { if (!document.hidden) { x.clearRect(0, 0, W, H); for (const f of fl) { f.y += f.s; f.w += .012; f.x += Math.sin(f.w) * .3; if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
      x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fillStyle = `rgba(255,255,255,${f.a})`; x.shadowColor = 'rgba(150,175,200,.6)'; x.shadowBlur = 2; x.fill(); } } requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }

  const greet = '<div class="x-greet">Season’s Greetings</div><span class="x-greet-lo">ສຸກສັນວັນຄຣິສມາດ ແລະ ສະບາຍດີປີໃໝ່</span>';
  const page = document.body.classList.contains('member-page') ? 'member' : location.pathname.startsWith('/gift') ? 'gift' : document.querySelector('.club-hero') ? 'club' : (document.querySelector('.home-hero') ? 'home' : 'other');
  snow();

  if (page === 'member') {
    const main = document.querySelector('.mp');
    mountValance('harlequin', main);
    const head = document.querySelector('.mp-head'); head.insertAdjacentHTML('afterbegin', greet); mountGarland(main);
    const holder = document.querySelector('.kc-holder');
    if (holder) {
      const f = document.createElement('div'); f.className = 'x-frame'; holder.prepend(f); holder.insertAdjacentHTML('afterbegin', sprig);
      const draw = () => { f.innerHTML = frameSVG(holder.clientWidth, holder.clientHeight); }; draw();
      if (window.ResizeObserver) new ResizeObserver(draw).observe(holder);
      const foot = holder.querySelector('.kc-hfoot'); if (foot) foot.insertAdjacentHTML('beforebegin', '<div class="x-edition">Winter Edition<span>ສະບັບລະດູໜາວ</span></div>');
    }
    const extra = document.getElementById('extra');
    if (extra) {
      const note = `<div class="x-note"><img src="/assets/festive/shop-stripe.webp" alt="Maison Matcha at Christmas" loading="lazy" width="900" height="1012"><div class="x-in">
        <b>Merry Christmas from Maison Matcha</b><p>A warm cup, a quiet moment — thank you for sharing your rituals with us this year.</p>
        <p class="lo">ຂອບໃຈທີ່ເປັນສ່ວນໜຶ່ງຂອງ Maison Matcha ໃນປີນີ້</p></div></div>`;
      const add = () => { if (!extra.querySelector('.x-note') && extra.children.length) extra.insertAdjacentHTML('afterbegin', note); };
      new MutationObserver(add).observe(extra, { childList: true }); add();
    }
  } else if (page === 'gift') {
    const wrap = document.querySelector('.wrap'); mountValance('stripe', wrap);
    const brand = document.querySelector('.brand'); if (brand) brand.insertAdjacentHTML('beforebegin', greet);
  } else if (page === 'club') {
    mountValance('stripe', document.querySelector('.site-head'));
    const hero = document.querySelector('.club-hero'); if (hero) hero.insertAdjacentHTML('afterbegin', greet);
  } else if (page === 'home') {
    const head = document.querySelector('.site-head'); mountValance('harlequin', head);
    const hero = document.querySelector('.home-hero');
    if (hero) {
      hero.insertAdjacentHTML('afterbegin', `<div class="x-hgreet">${greet}</div>`);
      hero.insertAdjacentHTML('afterend', `<section class="wrap"><a class="x-banner" href="/club"><img src="/assets/festive/join-club.webp" alt="Join the Club — register at maisonmatcha.live/club" loading="lazy" width="900" height="1012">
        <div class="x-in"><b>Join Matcha Club this Christmas</b><p>Free membership — buy 10 drinks, get 1 free.</p><p class="lo">ສະໝັກສະມາຊິກຟຣີ · ຊື້ຄົບ 10 ຈອກ ຮັບຟຣີ 1 ຈອກ</p><span class="x-tag">JOIN NOW · ສະໝັກເລີຍ</span></div></a></section>`);
    }
  }
})();
