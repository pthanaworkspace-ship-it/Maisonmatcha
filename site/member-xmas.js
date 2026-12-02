// Maison Matcha Club — Christmas edition of the member card page.
// Active from 1 Dec to 6 Jan (Lao time). Preview any day with ?xmas=1; turn off with ?xmas=0.
(() => {
  const q = new URLSearchParams(location.search).get('xmas');
  const now = new Date(Date.now() + 7 * 3600e3); const m = now.getUTCMonth() + 1; const d = now.getUTCDate();
  const season = m === 12 || (m === 1 && d <= 6);
  if (q === '0' || (!season && q !== '1')) return;
  document.body.classList.add('xmas');

  // header greeting
  const head = document.querySelector('.mp-head');
  if (head) head.insertAdjacentHTML('afterbegin', '<div class="xm-greet">Season’s Greetings</div><span class="xm-greet-lo">ສຸກສັນວັນຄຣິສມາດ ແລະ ປີໃໝ່</span>');

  // holder decorations
  const holder = document.querySelector('.kc-holder');
  if (holder) {
    holder.insertAdjacentHTML('afterbegin', `
      <i class="xm-flakes"></i><i class="xm-line"></i><i class="xm-ribbon"></i>
      <svg class="xm-bow" viewBox="0 0 122 90" aria-hidden="true">
        <defs><linearGradient id="xmB" x1="0" x2="1"><stop offset="0" stop-color="#5E1824"/><stop offset=".5" stop-color="#9A3545"/><stop offset="1" stop-color="#5E1824"/></linearGradient></defs>
        <path d="M61 40 C44 8 12 10 18 32 C22 48 48 46 61 40Z" fill="url(#xmB)" stroke="#C2A061" stroke-width="1"/>
        <path d="M61 40 C78 8 110 10 104 32 C100 48 74 46 61 40Z" fill="url(#xmB)" stroke="#C2A061" stroke-width="1"/>
        <path d="M30 26 C40 24 50 30 58 38" stroke="#C2A061" stroke-width=".7" fill="none" opacity=".7"/><path d="M92 26 C82 24 72 30 64 38" stroke="#C2A061" stroke-width=".7" fill="none" opacity=".7"/>
        <path d="M57 43 L44 86 L53 80 L58 88 L62 45Z" fill="#7E2333" stroke="#C2A061" stroke-width=".8"/>
        <path d="M65 43 L76 84 L68 80 L63 87 L60 45Z" fill="#6A1D2A" stroke="#C2A061" stroke-width=".8"/>
        <ellipse cx="61" cy="40" rx="8" ry="7" fill="#9A3545" stroke="#E3CC94" stroke-width="1.2"/>
      </svg>
      <svg class="xm-sprig" viewBox="0 0 78 62" aria-hidden="true">
        <g stroke="#E3CC94" stroke-width=".9" stroke-linejoin="round">
          <path d="M38 34 C30 30 26 22 20 22 C22 18 18 14 14 15 C14 10 9 8 6 9 C10 16 12 26 20 32 C26 36 33 36 38 34Z" fill="#3B7D54"/>
          <path d="M40 34 C46 26 54 24 58 18 C60 22 65 21 67 17 C70 21 74 21 76 19 C72 27 64 34 54 37 C48 39 43 37 40 34Z" fill="#347048"/>
          <path d="M38 36 C34 44 34 52 28 58 C32 58 34 61 37 60 C38 56 42 54 41 50 C44 46 43 40 40 36Z" fill="#2D6640"/>
        </g>
        <g stroke="#E3CC94" stroke-width=".6"><circle cx="39" cy="33" r="4" fill="#8E2A3A"/><circle cx="45.5" cy="37" r="3.4" fill="#7E2333"/><circle cx="35" cy="39" r="3.2" fill="#9A3545"/></g>
        <circle cx="38" cy="31.8" r="1" fill="#F4E3C0" opacity=".8"/>
      </svg>`);
    const foot = holder.querySelector('.kc-hfoot');
    if (foot) foot.insertAdjacentHTML('beforebegin', '<div class="xm-edition">Winter Edition · 2026<span>ສະບັບລະດູໜາວ</span></div>');
  }

  // a short seasonal note under the card (once the page has loaded the card)
  const extra = document.getElementById('extra');
  if (extra) {
    const note = '<div class="xm-note"><b>Merry Christmas from Maison Matcha</b><p>A warm cup, a quiet moment — thank you for sharing your rituals with us this year.</p><p>ຂອບໃຈທີ່ເປັນສ່ວນໜຶ່ງຂອງ Maison Matcha ໃນປີນີ້ · ສຸກສັນວັນຄຣິສມາດ</p></div>';
    const add = () => { if (!extra.querySelector('.xm-note') && extra.children.length) extra.insertAdjacentHTML('afterbegin', note); };
    new MutationObserver(add).observe(extra, { childList: true }); add();
  }

  // gold-dust snowfall (light: ~36 flakes, slow, pauses when the tab is hidden)
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas'); c.className = 'xm-snow'; document.body.prepend(c);
  const x = c.getContext('2d'); let W = 0; let H = 0; const dpr = Math.min(2, devicePixelRatio || 1);
  const size = () => { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size(); addEventListener('resize', size);
  const flakes = Array.from({ length: 36 }, () => ({ x: Math.random() * W, y: Math.random() * H, r: .8 + Math.random() * 1.9, s: .18 + Math.random() * .4, w: Math.random() * 6.28, a: .25 + Math.random() * .45 }));
  const tick = () => {
    if (!document.hidden) {
      x.clearRect(0, 0, W, H);
      for (const f of flakes) {
        f.y += f.s; f.w += .01; f.x += Math.sin(f.w) * .25;
        if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
        x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fillStyle = `rgba(194,160,97,${f.a})`; x.fill();
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
