// Maison Matcha — Christmas season layer for the customer pages (home, /club, member card, gift voucher).
// Uses the "Striped Christmas Web Kit" artwork (assets/festive/kit): striped header with pink bow, watercolour tree,
// striped member-card sleeve, evergreen gift box (split into lid + box so the opening animation still works),
// and the voucher ribbon strip. Live data (names, stamps, QR, amounts, codes, dates) stays in the existing components.
// Active 1 Dec – 6 Jan (Lao time). Preview any day with ?xmas=1; hide with ?xmas=0.
(() => {
  const q = new URLSearchParams(location.search).get('xmas');
  const t = new Date(Date.now() + 7 * 3600e3); const mo = t.getUTCMonth() + 1; const dy = t.getUTCDate();
  if (q === '0' || (!(mo === 12 || (mo === 1 && dy <= 6)) && q !== '1')) return;
  document.documentElement.classList.add('xmas');
  const K = '/assets/festive/kit/';
  const GOLD = '#A7742D';
  const star = (r) => `<svg viewBox="-9 -9 18 18" width="15" height="15" aria-hidden="true"><path d="M0-${r}C1-2 2-1 ${r} 0 2 1 1 2 0 ${r}-1 2-2 1-${r} 0-2-1-1-2 0-${r}Z" fill="${GOLD}"/></svg>`;
  const divider = `<div class="x-div" aria-hidden="true"><i></i>${star(8)}<i></i></div>`;
  const greet = '<div class="x-greet">Season’s Greetings</div><span class="x-greet-lo">ສຸກສັນວັນຄຣິສມາດ ແລະ ສະບາຍດີປີໃໝ່</span>';
  const header = (before) => { if (!before) return; before.insertAdjacentHTML('beforebegin', `<div class="x-head" aria-hidden="true"><img src="${K}striped-header.webp" width="386" height="79" alt=""></div>`); };
  const frame = () => document.body.insertAdjacentHTML('beforeend', '<div class="x-pageframe" aria-hidden="true"></div>');
  const page = document.body.classList.contains('member-page') ? 'member' : location.pathname.startsWith('/gift') ? 'gift' : document.querySelector('.club-hero') ? 'club' : (document.querySelector('.home-hero') ? 'home' : 'other');
  frame();

  if (page === 'member') {
    header(document.querySelector('.mp'));
    const head = document.querySelector('.mp-head'); head.insertAdjacentHTML('afterbegin', greet); head.insertAdjacentHTML('beforeend', divider);
    const holder = document.querySelector('.kc-holder');
    if (holder) holder.insertAdjacentHTML('afterbegin', '<span class="x-sr">Maison Matcha Club · Christmas edition</span>');
    const extra = document.getElementById('extra');
    if (extra) {
      const note = `<div class="x-note">${divider}<img src="/assets/festive/shop-stripe.webp" alt="" loading="lazy" width="900" height="1012"><div class="x-in">
        <b>Merry Christmas from Maison Matcha</b><p>A warm cup, a quiet moment — thank you for sharing your rituals with us this year.</p>
        <p class="lo">ຂອບໃຈທີ່ເປັນສ່ວນໜຶ່ງຂອງ Maison Matcha ໃນປີນີ້</p></div></div>`;
      const add = () => { if (!extra.querySelector('.x-note') && extra.children.length) extra.insertAdjacentHTML('afterbegin', note); };
      new MutationObserver(add).observe(extra, { childList: true }); add();
    }
  } else if (page === 'gift') {
    header(document.querySelector('.wrap'));
    const brand = document.querySelector('.brand'); if (brand) brand.insertAdjacentHTML('afterend', divider);
    const stage = document.getElementById('stage');
    const dress = () => {
      const lid = stage.querySelector('.lid'); if (lid && !lid.querySelector('img')) lid.insertAdjacentHTML('beforeend', `<img class="x-lid" src="${K}gift-lid.webp" width="361" height="142" alt="">`);
      const base = stage.querySelector('.base'); if (base && !base.querySelector('img')) base.insertAdjacentHTML('beforeend', `<img class="x-base" src="${K}gift-base.webp" width="361" height="223" alt="">`);
      const head = stage.querySelector('.card .c-head'); if (head && !stage.querySelector('.x-ribbon')) head.insertAdjacentHTML('beforebegin', `<img class="x-ribbon" src="${K}voucher-ribbon.webp" width="319" height="86" alt="">`);
    };
    new MutationObserver(dress).observe(stage, { childList: true }); dress();
  } else if (page === 'club' || page === 'home') {
    header(document.querySelector('.site-head'));
    const hero = document.querySelector(page === 'club' ? '.club-hero' : '.home-hero');
    if (hero && page === 'club') hero.insertAdjacentHTML('afterbegin', greet + divider);
    if (hero && page === 'home') {
      hero.insertAdjacentHTML('afterbegin', `<div class="x-hgreet">${greet}<img class="x-tree" src="${K}holiday-tree.webp" width="361" height="367" alt="">${divider}</div>`);
      hero.insertAdjacentHTML('afterend', `<section class="wrap"><a class="x-banner" href="/club"><img src="/assets/festive/join-club.webp" alt="Join the Club — register at maisonmatcha.live/club" loading="lazy" width="900" height="1012">
        <div class="x-in">${divider}<b>Join Matcha Club this Christmas</b><p>Free membership — buy 10 drinks, get 1 free.</p><p class="lo">ສະໝັກສະມາຊິກຟຣີ · ຊື້ຄົບ 10 ຈອກ ຮັບຟຣີ 1 ຈອກ</p><span class="x-tag">Join now · ສະໝັກເລີຍ ›</span></div></a></section>`);
    }
  }
})();
