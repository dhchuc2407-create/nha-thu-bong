/* Tắm mát: bồn sứ đầy bọt, năm món đồ tắm nằm sẵn trên kệ, dùng món nào cũng có phản ứng; xong thì chọn mũ nơ thật xinh */
(() => {
const { M, Vat, keo, cham, goiy, phao, cach, wait, tron, ri, rnd, hang, san } = K, { thu, dau, vat, st, p, el, MIENG } = HINH, T = TRO, { nen, dat, diem, cham0, bayLen } = T;
const BUN = i => `<svg viewBox="0 0 60 50">${p('M8 26C0 12 18 2 28 8C38 0 58 8 54 24C60 38 44 48 32 42C20 50 6 42 8 26Z', ['#8A5A3A', '#7A4C2E', '#94653F'][i % 3])}${el(20, 18, 8, 5, '#C08B62', 'opacity=".8"')}${el(40, 31, 5, 3.5, '#5E3B24', 'opacity=".7"')}</svg>`;
const BOT = `<div class="bot3"></div>`, GIOT = `<svg viewBox="0 0 20 28">${p('M10 0C20 14 20 28 10 28C0 28 0 14 10 0Z', '#4DB7EA')}${el(7, 18, 2.4, 4, '#fff', 'opacity=".85"')}</svg>`;
const KHAN = `<svg viewBox="0 0 100 100"><defs><linearGradient id="kh1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFC4DA"/><stop offset="1" stop-color="#FF7FAE"/></linearGradient></defs><g transform="rotate(7 50 50)">${p('M14 14Q50 24 86 14Q90 50 86 86Q50 96 14 86Q10 50 14 14Z', 'url(#kh1)')}${p('M66 19Q78 17 86 14Q90 50 86 86Q78 89 66 91Q72 50 66 19Z', '#8A1F5C', 'opacity=".14"')}${p('M12 64Q50 74 88 64V73Q50 83 13 73Z', '#fff', 'opacity=".85"')}<image href="img/tim-hong.webp" x="35" y="26" width="30" height="30"/></g></svg>`;
const SEN = `<svg viewBox="0 0 100 100"><defs><linearGradient id="se1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EAF3FF"/><stop offset="1" stop-color="#8FB0D8"/></linearGradient></defs><path d="M96 6C92 30 80 34 62 42" fill="none" stroke="#7FA2CF" stroke-width="13" stroke-linecap="round"/><path d="M93 8C89 26 78 31 62 38" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/><g transform="rotate(35 48 50)">${p('M18 50Q20 24 48 24Q76 24 78 50Z', 'url(#se1)')}<rect x="10" y="47" width="76" height="13" rx="6.5" fill="#5E8FD0"/><rect x="16" y="49" width="40" height="4" rx="2" fill="#fff" opacity=".6"/></g></svg>`;
const DO = { xa: vat('xaphong'), goi: vat('daugoi'), sen: SEN, khan: KHAN }, BUOC = [['xa', 'tam1'], ['goi', 'goi'], ['sen', 'tam2'], ['khan', 'tam3']];
const THAN = 'M10 14H290C290 74 262 112 214 112H86C38 112 10 74 10 14Z';
/* vịt cao su vàng */
T.VITV = `<svg viewBox="0 0 100 100">${p('M46 48C62 58 80 54 92 44C102 74 84 94 52 94C20 94 4 78 9 60C12 50 24 46 34 54', 'url(#g-ga)')}${el(34, 32, 24, 23, 'url(#g-ga)')}${p('M44 62C58 58 72 64 74 72C64 82 46 80 44 62Z', '#E8861A', 'opacity=".45"')}${p('M14 34C2 30 -4 36 0 41C6 46 14 44 18 42Z', 'url(#g-mo)')}${el(30, 28, 4.6, 5.6, 'url(#g-mat)')}${el(31.5, 26, 1.7, 1.7, '#fff')}${el(40, 18, 9, 5, '#fff', 'opacity=".5" transform="rotate(24 40 18)"')}${el(42, 38, 5, 3.6, '#FF6F91', 'opacity=".55"')}</svg>`;
T.BON = `<svg viewBox="0 0 300 140" preserveAspectRatio="none"><defs><linearGradient id="bo1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#EAF1FF"/><stop offset="1" stop-color="#B4C6EC"/></linearGradient><linearGradient id="bo2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE48A"/><stop offset="1" stop-color="#EE9E1E"/></linearGradient></defs>${[[62, -1], [238, 1]].map(([x, q]) => p(`M${x - 16} 104Q${x + q * 6} 116 ${x + q * 20} 134Q${x + q * 2} 140 ${x - q * 8} 128Q${x - q * 14} 118 ${x + 16} 104Z`, 'url(#bo2)')).join('')}${p(THAN, 'url(#bo1)')}${p('M30 34C34 66 50 88 74 98', 'none', 'stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".95"')}${p('M290 26C286 80 258 112 214 112H86C70 112 56 108 45 101C110 104 226 100 262 26Z', '#6F86C9', 'opacity=".16"')}<g transform="translate(150 68)"><g transform="translate(-19 -21) scale(.38)">${T.VITV.replace(/<svg[^>]*>|<\/svg>/g, '')}</g></g>${[92, 208].map(x => `<image href="img/hoadao.webp" x="${x - 11}" y="50" width="22" height="22"/>`).join('')}<rect x="0" y="2" width="300" height="21" rx="10.5" fill="url(#bo1)"/><rect x="0" y="2" width="300" height="21" rx="10.5" fill="none" stroke="#C6D5F3" stroke-width="1.5"/><rect x="12" y="6" width="276" height="5" rx="2.5" fill="#fff"/></svg>`;

T.tam = async c => {
  const s = c.st, u = M.u; if (!s.v) { s.v = ['be', ...tron(HINH.THU.filter(k => k !== 'be')).slice(0, 2)]; s.i = 0; }
  san.style.background = 'linear-gradient(#A6E6F5,#E4F8FF)';
  /* bố cục: bồn ở giữa (ngang) hoặc phía trên kệ (dọc) */
  const L = M.L, by = M.H * (L ? .93 : .72), tw = Math.min(L ? 100 * u : 94 * u, M.W * (L ? .54 : .95)), th = tw * (L ? .4 : .467), tx = M.W / 2, ty = by - th * .46, mep = ty - th * .4;
  const gach = `repeating-linear-gradient(90deg,transparent 0 ${11.4 * u}px,rgba(255,255,255,.75) ${11.4 * u}px ${12 * u}px),repeating-linear-gradient(transparent 0 ${11.4 * u}px,rgba(255,255,255,.75) ${11.4 * u}px ${12 * u}px)`;
  const cx = L ? M.W * .13 : M.W * .2, cy = L ? M.H * .34 : M.H * .2, cw = L ? 38 * u : 32 * u;
  nen(`<div style="left:0;right:0;top:${mep - 34 * u}px;height:${by - mep + 34 * u}px;background:${gach},linear-gradient(#8FD8EE,#BDEBF7)"></div><div style="left:0;right:0;top:${mep - 36 * u}px;height:${3 * u}px;background:linear-gradient(#fff,#CFE4F7);box-shadow:0 ${u}px ${2 * u}px rgba(40,90,140,.15)"></div>` +
    dat(cx, cy, cw, cw, `<svg viewBox="0 0 120 120"><defs><clipPath id="tr"><circle cx="60" cy="60" r="47"/></clipPath><linearGradient id="tr1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#57B4F0"/><stop offset="1" stop-color="#E2F7FF"/></linearGradient></defs>${el(60, 63, 57, 57, '#2B5A8A', 'opacity=".14"')}${el(60, 60, 57, 57, '#fff')}<g clip-path="url(#tr)"><rect width="120" height="120" fill="url(#tr1)"/><image href="img/cauvong.webp" x="38" y="30" width="62" height="62"/><image href="img/may.webp" x="14" y="30" width="38" height="38"/>${el(40, 122, 60, 34, '#8FDB8A')}${el(96, 124, 50, 30, '#63C274')}</g><path d="M60 12V108M12 60H108" stroke="#fff" stroke-width="5"/></svg>`) +
    (L ? dat(M.W * .87, M.H * .2, 26 * u, 26 * u, vat('guong')) : dat(M.W * .82, M.H * .19, 28 * u, 28 * u, vat('guong'))) +
    `<div style="left:0;right:0;top:${by}px;bottom:0;background:linear-gradient(#FFD9B8,#F3AE86)"></div><div style="left:0;right:0;top:${by}px;height:${1.8 * u}px;background:#fff"></div>` + dat(tx, by + 5 * u, tw * 1.12, 13 * u, `<svg viewBox="0 0 200 24" preserveAspectRatio="none">${el(100, 12, 99, 11, '#FF9DBE')}${el(100, 11, 90, 8, '#FFC4DA')}</svg>`) +
    '');
  const bon = new Vat(T.BON, tx, ty, tw, th); bon.e.style.zIndex = 12;
  /* bọt ở miệng bồn */
  const mb = new Vat(Array.from({ length: 13 }, (_, i) => `<div class="bot3" style="position:absolute;left:${i * 7.4 - 1}%;top:${[30, 8, 36, 0, 26, 12, 34, 6, 28, 2, 32, 14, 30][i]}%;width:${[11, 13, 10, 14, 11, 13, 10, 14, 11, 13, 11, 13, 10][i]}%;aspect-ratio:1"></div>`).join(''), tx, mep - 3 * u, tw * .86, tw * .13); mb.e.style.zIndex = 11; mb.i.style.position = 'relative'; mb.i.classList.add('lo');
  const choi = [['vit', -.36, 14], ['thuyen', .37, 15]].map(([k, x, w]) => { const v = new Vat(k === 'vit' ? T.VITV : vat(k), tx + x * tw, mep - 7 * u, w * u); v.i.classList.add('lo'); v.e.style.zIndex = 11; cham(v, () => { v.dien('nay'); AM.fx('boing'); AM.fx('nhogiot'); for (let j = 0; j < 5; j++) bayLen(GIOT, v.x, v.y - 5 * u, 3 * u, rnd(-12, 12) * u, -rnd(8, 18) * u, 500); setTimeout(() => v.i.classList.add('lo'), 750); }); return v; });
  const lopT = nen(''); lopT.style.zIndex = 28;
  /* bong bóng bay, chạm là vỡ */
  const bb = new Set(); let tb = 1, t0 = performance.now(); const no = b => { bb.delete(b); AM.fx('pop'); phao(b.x, b.y, 7, 13); b.xoa(); };
  (function v(t) { if (!c.ok()) return; const d = Math.min(.05, Math.max(0, (t - t0) / 1000)); t0 = t; tb -= d;
    if (tb < 0 && bb.size < 5) { tb = 1.5; const w = rnd(9, 15) * u, b = new Vat(`<div class="bb" style="--c:${['#FF9DB5', '#FFD15C', '#9CC8FF', '#D0A8FF'][ri(4)]};border-width:2px"></div>`, tx + rnd(-.48, .48) * tw, mep - 4 * u, w); b.x0 = b.x; b.t = rnd(0, 6); b.e.style.zIndex = 9; cham(b, () => no(b)); bb.add(b); }
    for (const b of bb) { b.t += d; b.y -= 9 * u * d; b.x = b.x0 + Math.sin(b.t * 1.4) * 4 * u; b.ve(); if (b.y < -b.w) { bb.delete(b); b.xoa(); } } requestAnimationFrame(v); })(t0);
  /* kệ đồ tắm */
  const z = L ? Math.min(25 * u, M.W * .11) : Math.min(M.W / 4.4, (M.H - by) * .62, 26 * u), hoD = i => L ? { x: i < 2 ? M.W * .075 + (i % 2) * z * 1.12 : M.W * .925 - (3 - i) * z * 1.12, y: M.H * .8 } : { x: M.W * (i + .5) / 4, y: by + (M.H - by) * .56 };
  if (L) nen([0, 1].map(k => { const a = hoD(k * 2), b = hoD(k * 2 + 1); return `<div class="kinh" style="left:${a.x - z * .62}px;top:${a.y - z * .62}px;width:${b.x - a.x + z * 1.24}px;height:${z * 1.24}px;border-radius:${z * .3}px"></div>`; }).join('')).style.zIndex = 13;
  else nen(`<div class="kinh" style="left:${M.W * .02}px;right:${M.W * .02}px;top:${hoD(0).y - z * .62}px;height:${z * 1.24}px;border-radius:${z * .3}px"></div>`).style.zIndex = 13;

  for (; s.i < s.v.length; s.i++) {
    const k = s.v[s.i], ah = Math.min((mep - 13 * u) * 1.42, 104 * u), aw = ah * .833, a = new Vat(thu(k), tx, -ah, aw, ah); a.e.style.zIndex = 5; const ay = mep - ah * .2, td = cham0(5, dau(k)); td(0);
    AM.fx('vut'); await a.toi({ y: ay }, 650, 'nay'); if (!c.ok()) return; AM.fx('nhogiot'); for (let j = 0; j < 8; j++) bayLen(GIOT, tx + rnd(-20, 20) * u, mep - 3 * u, 4 * u, rnd(-14, 14) * u, -rnd(10, 26) * u, 600);
    const P = (x, y) => diem(a, x, y), lop = document.createElement('div'); lop.className = 'nen'; lop.style.zIndex = 8; san.append(lop);
    const them = (o, w, h, html, r = 0) => { const d = document.createElement('div'); d.style.cssText = `left:${o.x - w / 2}px;top:${o.y - h / 2}px;width:${w}px;height:${h}px;transform:rotate(${r}deg)`; d.innerHTML = html; lop.append(d); return { x: o.x, y: o.y, d, m: 1 }; };
    let bun = [[44, 40], [156, 44], [32, 104], [168, 100], [84, 168], [122, 158]].map((q, i) => them(P(...q), aw * .17, aw * .145, BUN(i), rnd(0, 360))), bot = [], toc = [], giot = [], buoc = 0, xongB;
    if (c.dau) { c.dau = false; await AM.noi('i_tam'); if (!c.ok()) return; }
    const R = aw * .24, mon = (ds, q, r, n) => ds.filter(b => { if (cach(b, q) < r) { b.m -= n; b.d.style.opacity = Math.max(0, b.m); if (b.m <= .1) { b.d.remove(); return false; } } return true; });
    const trong = q => Math.hypot((q.x - a.x) / (aw * .46), (q.y - (a.y - ah * .1)) / (ah * .44)) < 1 && q.y < mep + 5 * u;
    const themBot = (q, ds, w, toida, thua) => { if (ds.length < toida && !ds.some(b => cach(b, q) < thua)) { const b = them(q, w, w, BOT); ds.push(b); b.d.animate([{ scale: 0 }, { scale: 1.2 }, { scale: 1 }], 280); AM.fx('bot'); } };
    const roi = (q, n) => { for (let j = 0; j < n; j++) { const w = 3 * u, t = document.createElement('div'); t.style.cssText = `left:${q.x + rnd(-6, 6) * u}px;top:${q.y}px;width:${w}px;height:${w * 1.5}px`; t.innerHTML = GIOT; lopT.append(t); t.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${-6 * u}px,${26 * u}px)`, opacity: .2 }], 420).onfinish = () => t.remove(); } };
    /* tóc bọt: mọc cao dần thành chỏm */
    const TOC = [[100, 10, 60], [66, 22, 46], [134, 22, 46], [84, -8, 48], [118, -10, 46], [100, -32, 40], [52, 40, 34], [148, 40, 34]];
    const CON = { xa: () => bun.length || bot.length < 9, goi: () => toc.length < TOC.length, sen: () => bot.length + toc.length, khan: () => giot.length };
    const DICH = { xa: () => bun[0] || P(...[[100, 100], [60, 70], [140, 70], [100, 40]][bot.length % 4]), goi: () => P(100, 10), sen: () => toc[toc.length - 1] || bot[0], khan: () => giot[0] };
    let tt = 0, tg = 0, tn = 0; const XU = {
      xa: q => { bun = mon(bun, q, R, .1); /* xoa một chỗ thì bọt vẫn loang dần ra xung quanh */ const xa = Math.min(.34, .02 + bot.length * .02) * aw, e = { x: q.x + rnd(-xa, xa), y: q.y + rnd(-xa, xa) }; if (trong(q) && trong(e)) themBot(e, bot, rnd(.15, .24) * aw, 26, aw * .11); },
      goi: q => { if (cach(q, P(100, 20)) < aw * .5 && performance.now() - tn > 150 && toc.length < TOC.length) { tn = performance.now(); const [x, y, w] = TOC[toc.length]; themBot(P(x, y), toc, w / 240 * aw, 9, 0); a.dien('nhai', 260); } },
      sen: q => { const g = { x: q.x - 9 * u, y: q.y + 12 * u }; if (performance.now() - tg > 60) { tg = performance.now(); roi({ x: q.x - 8 * u, y: q.y + 5 * u }, 2); } for (const o of [g, { x: g.x - 4 * u, y: g.y + 12 * u }, q]) { bot = mon(bot, o, R * 1.1, .12); toc = mon(toc, o, R * 1.2, .12); } },
      khan: q => { giot = mon(giot, q, R * 1.15, .17); }
    }, TIENGD = { xa: 'bot', goi: 'bot', sen: 'nuoc', khan: 'vut' };
    /* bốn món đồ, lúc nào cũng cầm được món nào */
    const ds = BUOC.map(([ten], i) => { const h = hoD(i), v = new Vat(DO[ten], h.x, h.y, z); v.ten = ten; v.e.style.zIndex = 30; v.dat({ s: 0 }).toi({ s: 1 }, 380, 'nay', i * 90);
      const dung = () => { const q = { x: v.x, y: v.y }; for (const b of [...bb]) if (cach(b, q) < b.w * .7) no(b); XU[ten](q); if (performance.now() - tt > 190 && (trong(q) || ten === 'sen')) { tt = performance.now(); AM.fx(TIENGD[ten]); } a.mat(trong(q) ? 'cuoi' : ''); kiem(); };
      /* chạm một cái: món đồ tự bay tới làm mẫu vài vòng */
      const tuLam = async () => { if (v.khoa) return; v.khoa = true; for (let j = 0; j < 3 && c.ok(); j++) { const q = (CON[ten]() && DICH[ten]()) || P(100, 90); const dx = ten === 'sen' ? 9 * u : 0, dy = ten === 'sen' ? -12 * u : 0; await v.toi({ x: q.x + dx, y: q.y + dy }, 260, 'muot'); for (let m = 0; m < 9 && c.ok(); m++) { v.dat({ x: q.x + dx + Math.sin(m * 1.6) * 6 * u, y: q.y + dy + Math.cos(m * 1.3) * 3 * u }); dung(); await wait(40); } } if (!c.ok()) return; a.mat(''); await v.toi(hoD(i), 320); v.khoa = false; };
      keo(v, { bat: () => { v.i.classList.remove('sang'); }, di: dung, nhap: () => { v.toi(hoD(i), 150); tuLam(); }, tha: () => { a.mat(''); v.toi(hoD(i), 380).then(() => sang()); } }); return v; });
    const sang = () => ds.forEach((v, i) => v.i.classList.toggle('sang', i === buoc)), kiem = () => { if (buoc < 4 && !kiem.k && !CON[BUOC[buoc][0]]()) { kiem.k = 1; xongB(); } };
    for (; buoc < 4;) {
      const [ten, loi] = BUOC[buoc]; kiem.k = 0; if (ten === 'khan') { giot = [[62, 60], [140, 62], [36, 100], [164, 100], [72, 140], [128, 140], [100, 24]].map(q => them(P(...q), aw * .1, aw * .13, GIOT)); }
      const cho = new Promise(r => xongB = r); AM.noi(loi); sang(); goiy(() => { const q = DICH[ten](); return q && buoc < 4 && [ds[buoc], ten === 'sen' ? { x: q.x + 9 * u, y: q.y - 12 * u } : q]; }); await wait(350); kiem(); await cho; if (!c.ok()) return;
      td(++buoc); goiy(null); a.dien('nay').mat('cuoi'); AM.fx('dung'); phao(a.x, a.y - ah * .2, 18); await wait(850); if (!c.ok()) return; a.mat('');
    }
    ds.forEach(v => { v.khoa = true; v.toi({ s: 0 }, 260).then(() => v.xoa()); }); [...bot, ...toc].forEach(b => b.d.remove()); bun.forEach(b => b.d.remove());

    /* bước cuối: chọn đồ xinh đội lên đầu */
    AM.noi('chonmu'); const mu = tron([['vuongmien', 1], ['no', 1], ['nonket', 1], ['noncoi', 1], ['muthuatgia', 1]]).slice(0, L ? 4 : 4);
    await new Promise(r => { const vs = mu.map(([m], i) => { const h = hoD(i), v = new Vat(vat(m), h.x, h.y, z); v.e.style.zIndex = 30; v.dat({ s: 0 }).toi({ s: 1 }, 350, 'nay', i * 80); const doi = async () => { if (v.khoa) return; vs.forEach(q => q.khoa = true); goiy(null); const cao0 = k === 'tho' ? -6 : k === 'be' ? 0 : -4, q = P(100, cao0); await v.toi({ x: q.x, y: q.y - 1 * u, s: aw * .42 / z }, 300); if (!c.ok()) return; vs.filter(q => q !== v).forEach(q => q.toi({ s: 0 }, 200).then(() => q.xoa())); const e = document.createElement('div'); e.style.cssText = `position:absolute;left:${50 - 21}%;width:42%;top:${(cao0 + 44) / 2.88 - 21 / 1.2 - u / ah * 100}%`; e.innerHTML = vat(m); a.i.append(e); v.xoa(); AM.fx('nhan'); r(); }; keo(v, { nhap: doi, tha: () => cach(v, a) < ah * .55 ? doi() : v.toi(h, 300) }); return v; }); goiy(() => vs[0].khoa ? null : [vs[0], P(100, 0)]); });
    if (!c.ok()) return; td(5); a.mat('cuoi').dien('mua', 0); AM.fx('xong'); phao(a.x, a.y - ah * .2, 46, 60); AM.noi('tam4');
    [[8, 20], [192, 24], [20, 150], [182, 150], [100, -36]].forEach((q, i) => { const e = them(P(...q), aw * .17, aw * .17, T.LAP); e.d.animate([{ scale: 0 }, { scale: 1 }, { scale: 0 }], { duration: 900, delay: i * 160, iterations: 3 }); });
    await wait(3000); if (!c.ok()) return; a.i.classList.remove('mua'); await a.toi({ y: -ah }, 450, 'vao'); a.xoa(); lop.remove(); td.d.remove(); if (!c.ok()) return;
  }
  c.xong();
};
})();
