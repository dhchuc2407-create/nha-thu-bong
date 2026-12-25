/* Hai trò bé thích nhất, bản 2: cho ăn (ăn từng miếng, uống sữa, lau miệng) và tắm mát (bồn kính, vặn vòi, xà phòng, xả, lau, sấy) */
(() => {
const { $, M, Vat, keo, cham, goiy, phao, khen, cach, wait, tron, ri, rnd, hang, san } = K, { thu, dau, vat, can, cay, st, p, el } = HINH, T = TRO, { nen, dat } = T;
/* quy đổi tọa độ trong hình thú (khung -20 -44 240 288) ra màn hình */
const diem = (a, x, y) => ({ x: a.x - a.w / 2 + (x + 20) / 240 * a.w, y: a.y - a.h / 2 + (y + 44) / 288 * a.h });
/* mắt nhìn theo vật đang kéo */
const nhin = (a, o) => { const e = a.i.querySelector('.ey'); if (!e) return; if (!o) { e.style.translate = ''; return; } const m = diem(a, 100, 92), d = Math.hypot(o.x - m.x, o.y - m.y) || 1; e.style.translate = `${(o.x - m.x) / d * 5}px ${(o.y - m.y) / d * 5}px`; };
const gan = (a, x, y, w, html, z = 6) => { const q = diem(a, x, y), v = new Vat(html, q.x, q.y, w); v.e.style.zIndex = z; return v; };
/* thanh tiến độ của từng bạn: các chấm tròn trong ống kính */
const cham0 = (n, hinh) => { const d = document.createElement('div'); d.className = 'kinh chamtd'; d.innerHTML = `<div>${hinh}</div>` + '<i></i>'.repeat(n); san.append(d); return k => [...d.querySelectorAll('i')].forEach((e, i) => e.classList.toggle('co', i < k)); };

/* ===== CHO ĂN ===== */
const AN = { tho: 'carot', khi: 'chuoi', meo: 'ca', cho: 'xuong', gau: 'mat', truc: 'tre', voi: 'dua', ga: 'bap', heo: 'tao', cuu: 'la' };
const TRAI = ['carot', 'chuoi', 'dua', 'bap', 'tao', 'dau'];
const COC = n => `<svg viewBox="0 0 100 130"><path d="M62 62L78 4L92 0" fill="none" stroke="#EF5A47" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M62 62L78 4" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="6 9"/><clipPath id="coc"><path d="M14 34H86L78 116Q77 124 69 124H31Q23 124 22 116Z"/></clipPath><g clip-path="url(#coc)"><rect x="0" y="0" width="100" height="130" fill="#fff" opacity=".35"/><g class="sua" style="transform:translateY(${(1 - n) * 84}px)">${p('M-10 46Q10 38 30 46T70 46T110 46V140H-10Z', '#FFF8EA')}${p('M-10 46Q10 38 30 46T70 46T110 46V54Q90 46 70 54T30 54T-10 54Z', '#FFE1B8')}</g></g><path d="M14 34H86L78 116Q77 124 69 124H31Q23 124 22 116Z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" opacity=".95"/><path d="M24 46L30 108" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/></svg>`;
const KHAN = `<svg viewBox="0 0 100 100"><g transform="rotate(-8 50 50)">${p('M12 18Q50 8 88 18Q94 50 88 84Q50 94 12 84Q6 50 12 18Z', '#fff')}${p('M88 18Q94 50 88 84Q50 94 12 84Q11 79 10 74Q60 80 78 17Z', '#40204a', 'opacity=".08"')}${st('M19 25Q50 17 81 25Q86 50 81 77Q50 85 19 77Q14 50 19 25Z', '#4FA3E0', .9, 3)}${[[36, 40], [62, 38], [50, 60]].map(a => `<g transform="translate(${a[0] - 8} ${a[1] - 8}) scale(.16)">${vat('tim').replace(/<svg[^>]*>|<\/svg>/g, '')}</g>`).join('')}</g></svg>`;
T.an = async c => {
  const s = c.st, u = M.u; if (!s.ds) { s.ds = ['be', ...tron(Object.keys(AN)).slice(0, 2)]; s.i = 0; }
  const by = M.H * (M.L ? .64 : .63); san.style.background = '#FFCF86';
  /* bếp: cửa sổ nhìn ra đồi, đèn, bàn */
  const cw = (M.L ? 40 : 46) * u, cx = M.L ? M.W * .14 : M.W * .76, cy = M.L ? by * .52 : 34 * u;
  nen(`<div style="left:0;right:0;top:0;height:${by}px"><svg viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice">${Array.from({ length: 13 }, (_, i) => p(`M${i * 80} 0h40v500h-40Z`, '#FFD99B')).join('')}</svg></div>` +
    dat(cx, cy, cw, cw * .92, `<svg viewBox="0 0 200 184"><rect x="4" y="4" width="192" height="164" rx="26" fill="#fff"/><clipPath id="cs"><rect x="16" y="16" width="168" height="140" rx="16"/></clipPath><g clip-path="url(#cs)"><rect width="200" height="184" fill="#9BE0F2"/>${el(146, 50, 20, 20, '#FFE27A')}${el(60, 170, 90, 60, '#A9DB8B')}${el(160, 176, 90, 56, '#79C27A')}</g><path d="M100 14V158M14 86H186" stroke="#fff" stroke-width="9"/>${p('M-4 160H204V172Q204 180 196 180H4Q-4 180 -4 172Z', '#F0932B')}${p('M12 12H92Q86 70 22 78Q12 50 12 12Z', '#EF6F58', 'opacity=".92"')}${p('M188 12H108Q114 70 178 78Q188 50 188 12Z', '#EF6F58', 'opacity=".92"')}</svg>`) +
    (M.L ? dat(M.W * .87, by * .56, 34 * u, 25 * u, `<svg viewBox="0 0 170 124">${p('M4 60H166V72H4Z', '#B87526')}${p('M20 30H52V60H20Z', '#4FA3E0')}${p('M20 24H52V32H20Z', '#2F7DB8')}${p('M66 22H92V60H66Z', '#5DB65A')}${p('M66 16H92V24H66Z', '#3F8F45')}${el(128, 40, 21, 20, '#EF5A47')}${p('M124 8Q136 6 134 22', 'none', 'stroke="#3F8F45" stroke-width="5" stroke-linecap="round"')}${p('M10 72V84M160 72V84', 'none', 'stroke="#8A5A2B" stroke-width="6"')}</svg>`) : ''));
  const ban = nen(`<div style="left:0;right:0;top:${by}px;bottom:0;background:linear-gradient(#F27A5E,#D9523B)"></div><div style="left:0;right:0;top:${by}px;height:${2.4 * u}px;background:#FFB79E"></div>`); ban.style.zIndex = 5;
  const kay = document.createElement('div'); kay.className = 'kinh'; const kh = Math.min(M.H - by - 6 * u, M.L ? 34 * u : 56 * u), kw = Math.min(M.W * .95, M.L ? 128 * u : 95 * u), ky = by + (M.H - by) / 2 + 1 * u; kay.style.cssText = `position:absolute;z-index:6;left:${(M.W - kw) / 2}px;top:${ky - kh / 2}px;width:${kw}px;height:${kh}px;border-radius:${7 * u}px;pointer-events:none`; san.append(kay);
  const cao = (M.L ? 76 : 88) * u;
  for (; s.i < s.ds.length; s.i++) {
    const k = s.ds[s.i], la = k === 'be', a = new Vat(thu(k), M.W / 2, M.H + cao, cao * .833, cao); a.e.style.zIndex = 2; a.toi({ y: by - cao * .33 }, 650, 'nay'); AM.fx('boing');
    const TD = 5, td = cham0(TD, dau(k)); td(0); const het1 = $('.chamtd');
    const mieng = () => diem(a, 100, la ? 119 : 120), bui = []; let buoc = 0;
    const muon = tron(TRAI.filter(f => f !== AN[k])).slice(0, la ? 3 : 2), mon = la ? muon : [AN[k], ...muon];
    if (c.dau) { await AM.noi('i_an2'); c.dau = false; } else await wait(700); if (!c.ok()) return;
    const bw = (M.L ? 29 : 31) * u, mx = M.L ? a.x + cao * .6 : M.W - bw * .56, my = M.L ? by - 42 * u : Math.max(17 * u + bw * .5, by - cao * .98);
    const mong = new Vat('', mx, my, bw); mong.i.classList.add('lo'); mong.e.style.zIndex = 3;
    const nghi = h => { mong.i.innerHTML = `<div class="kinh mong"></div><div class="kinh mong n1"></div><div class="kinh mong n2"></div><div style="position:absolute;inset:19%">${h}</div>`; mong.dat({ s: 0 }).toi({ s: 1 }, 420, 'nay'); };

    /* bước 1: ba món, mỗi món ăn ba miếng */
    for (const f of mon) {
      nghi(vat(f)); const n = M.L ? 4 : 4, pool = tron([...new Set([...TRAI, ...Object.values(AN)])].filter(x => x !== f)).slice(0, n - 1), bay = tron([f, ...pool]), cot = M.L ? 4 : 2, hg = n / cot, fs = Math.min(kw / cot * .72, kh / hg * .8, 30 * u), X = hang(cot, (M.W - kw * .96) / 2, (M.W + kw * .96) / 2), Y = hang(hg, ky - kh * .47, ky + kh * .47);
      AM.noi(f === AN[k] ? 'w_' + k : 'x_' + f);
      await new Promise(r => {
        const vs = bay.map((g, i) => {
          const h = { x: X[i % cot], y: Y[Math.floor(i / cot)] }, v = new Vat(vat(g), h.x, h.y, fs); v.e.style.zIndex = 8; v.dat({ s: 0 }).toi({ s: 1 }, 350, 'nay', i * 70);
          keo(v, { di: () => { nhin(a, v); a.mat(cach(v, mieng()) < cao * .52 ? 'ha' : ''); }, tha: async () => {
            nhin(a); if (cach(v, mieng()) > cao * .5) { a.mat(''); v.toi(h, 380); return; }
            if (g !== f) { a.mat('').dien('lac', 500); AM.fx('sai'); AM.noi('no' + (1 + ri(2))); v.toi(h, 450); mong.dien('nay'); return; }
            v.khoa = true; vs.forEach(q => q.khoa = true); goiy(null); v.e.style.zIndex = 9; const m = mieng();
            for (let j = 1; j <= 3; j++) {
              a.mat('ha'); await v.toi({ x: m.x + (3 - j) * u, y: m.y + 6 * u, s: .8 }, 170); if (!c.ok()) return; AM.fx('nhai'); if (j < 3) v.i.innerHTML = can(g, j); else v.xoa();
              phao(m.x, m.y + 2 * u, 7, 13); a.mat('').dien('nhai', 520); if (j < 3) v.toi({ y: m.y + 13 * u }, 200); await wait(520); if (!c.ok()) return;
            }
            bui.push(gan(a, ...[[70, 122], [131, 118], [104, 137]][bui.length], cao * .085, `<svg viewBox="0 0 40 40">${p('M6 20C4 8 18 2 24 8C36 6 40 20 33 27C30 38 14 38 11 30C6 30 4 26 6 20Z', { carot: '#FF8A33', chuoi: '#FFD43B', dua: '#FF5D63', bap: '#F5AE12', tao: '#D93A35', dau: '#FF4F63', la: '#62B757', tre: '#62B757', mat: '#FFB31F' }[g] || '#C98A55')}${el(16, 16, 4, 3, '#fff', 'opacity=".6"')}</svg>`, 4));
            td(++buoc); a.mat('cuoi').dien('nay'); AM.fx('dung'); phao(a.x, a.y - cao * .3, 16); vs.forEach(q => q.e.isConnected && q.toi({ s: 0 }, 220).then(() => q.xoa())); await wait(900); a.mat(''); r();
          } }); return v;
        });
        goiy(() => { const v = vs[bay.indexOf(f)]; return v.khoa ? null : [v, mieng()]; });
      });
      if (!c.ok()) return;
    }

    /* bước 2: uống sữa, thả cốc vào miệng là bạn tự hút */
    const ch = Math.min(kh * .96, 38 * u), coc = new Vat(COC(1), M.W / 2, ky, ch * .77, ch); coc.e.style.zIndex = 8; coc.dat({ s: 0 }).toi({ s: 1 }, 400, 'nay'); nghi(`<div style="height:100%;padding:0 12%">${COC(1).replace(/coc/g, 'coc2')}</div>`); AM.noi('uong');
    await new Promise(r => {
      const o = () => ({ x: mieng().x - ch * .3, y: mieng().y + ch * .52 });
      keo(coc, { di: () => { nhin(a, coc); }, tha: async () => {
        nhin(a); if (cach(coc, o()) > cao * .42) { coc.toi({ x: M.W / 2, y: ky }, 380); return; }
        coc.khoa = true; goiy(null); await coc.toi(o(), 220); a.mat(''); for (let j = 1; j <= 5; j++) { if (!c.ok()) return; coc.i.querySelector('.sua').style.transform = `translateY(${j * 17}px)`; AM.fx('uc'); a.dien('nhai', 260); await wait(430); }
        bui.push(gan(a, 100, la ? 111 : 112, cao * .13, `<svg viewBox="0 0 60 60">${p('M4 30Q14 12 30 22Q46 12 56 30Q44 36 30 30Q16 36 4 30Z', '#fff')}</svg>`, 4)); td(++buoc); a.mat('cuoi').dien('nay'); AM.fx('dung'); await coc.toi({ s: 0, y: ky }, 300); coc.xoa(); a.mat(''); r();
      } }); goiy(() => [coc, o()]);
    });
    if (!c.ok()) return;

    /* bước 3: lau miệng */
    nghi(KHAN); const kn = new Vat(KHAN, M.W / 2, ky, 27 * u); kn.e.style.zIndex = 8; kn.dat({ s: 0 }).toi({ s: 1 }, 400, 'nay'); AM.noi('lau');
    await new Promise(r => {
      const lau = () => { for (const b of bui.slice()) if (cach(b, kn) < cao * .13) { bui.splice(bui.indexOf(b), 1); b.toi({ s: 0 }, 200).then(() => b.xoa()); AM.fx('vut'); phao(b.x, b.y, 5, 10); }
        if (!bui.length && !kn.khoa) { kn.khoa = true; goiy(null); r(); } };
      keo(kn, { bat: () => a.mat('nham'), di: lau, tha: () => { lau(); a.mat(''); if (!kn.khoa) kn.toi({ x: M.W / 2, y: ky }, 350); } }); goiy(() => bui[0] && [kn, bui[0]]);
    });
    if (!c.ok()) return; kn.toi({ s: 0 }, 300).then(() => kn.xoa()); td(++buoc); mong.toi({ s: 0 }, 250); a.mat('cuoi').dien('mua', 0); AM.fx('xong'); phao(a.x, a.y - cao * .25, 50, 62);
    for (let j = 0; j < 7; j++) { const h = new Vat(vat('tim', K.MAU[j % 6]), a.x + rnd(-24, 24) * u, a.y - cao * .1, 9 * u); h.e.style.zIndex = 9; h.dat({ s: .3 }).toi({ y: h.y - rnd(24, 42) * u, s: 1 }, 1100, 'ra', j * 130).then(() => h.toi({ s: 0 }, 250)).then(() => h.xoa()); }
    await AM.noi('no3'); await wait(1300); if (!c.ok()) return; mong.xoa(); het1.remove(); a.i.classList.remove('mua'); a.mat(''); await a.toi({ y: M.H + cao }, 400, 'vao'); a.xoa(); if (!c.ok()) return;
  }
  c.xong();
};

/* ===== TẮM MÁT ===== */
const DO = {
  xa: `<svg viewBox="0 0 100 100"><g transform="rotate(-14 50 50)">${p('M14 34Q14 22 26 22H74Q86 22 86 34V66Q86 78 74 78H26Q14 78 14 66Z', '#74D3A0')}${p('M14 56H86V66Q86 78 74 78H26Q14 78 14 66Z', '#40204a', 'opacity=".13"')}${[[30, 36, 5], [52, 32, 4], [70, 42, 6], [40, 54, 6], [60, 62, 4], [26, 64, 3]].map(a => el(...a, a[2], '#45B27C')).join('')}${st('M22 30H78', '#fff', .8)}</g>${el(20, 22, 12, 12, '#fff')}${el(36, 14, 9, 9, '#fff')}${el(82, 82, 10, 10, '#fff')}</svg>`,
  voi: `<svg viewBox="0 0 100 100"><path d="M96 4C98 34 80 34 66 40" fill="none" stroke="#5E88B8" stroke-width="11" stroke-linecap="round"/><g transform="rotate(38 52 52)">${p('M22 44Q26 22 50 22Q74 22 78 44Z', '#7FB2E5')}${p('M16 42H84Q88 42 88 48Q88 54 84 54H16Q12 54 12 48Q12 42 16 42Z', '#4F86C2')}</g>${[[18, 66], [30, 80], [44, 90], [10, 82], [24, 95]].map(a => p(`M${a[0]} ${a[1] - 8}q7 9 0 12q-7 -3 0 -12Z`, '#5BC1EE')).join('')}</svg>`,
  say: `<svg viewBox="0 0 100 100">${p('M44 50L58 52L50 92Q48 97 42 95L36 93Q32 91 34 86Z', '#5B45A8')}${p('M8 34Q8 28 14 28L56 22V60L14 54Q8 54 8 48Z', '#B79CFF')}${el(62, 41, 23, 23, '#8E6BE0')}${el(62, 41, 13, 13, '#5B45A8')}${el(62, 41, 6, 6, '#FFC83D')}${p('M4 28H12V54H4Z', '#5B45A8')}${st('M18 34L46 30', '#fff', .8)}</svg>`,
  khan: `<svg viewBox="0 0 100 100"><g transform="rotate(8 50 50)">${p('M16 14Q50 24 84 14V84Q50 94 16 84Z', '#FF8DB0')}${p('M64 18Q74 17 84 14V84Q74 87 64 88Z', '#40204a', 'opacity=".12"')}${p('M16 62Q50 72 84 62V72Q50 82 16 72Z', '#fff', 'opacity=".75"')}${st('M22 22Q50 30 78 22', '#fff', .8)}${p('M50 54C36 44 34 36 38 32C43 27 49 31 50 35C51 31 57 27 62 32C66 36 64 44 50 54Z', '#fff', 'opacity=".85"')}</g></svg>`
};
const BUN = `<svg viewBox="0 0 60 50">${p('M8 26C0 12 18 2 28 8C38 0 58 8 54 24C60 38 44 48 32 42C20 50 6 42 8 26Z', '#7B5236')}${el(22, 20, 6, 4, '#9C7050')}${el(40, 30, 4, 3, '#5E3B24')}</svg>`;

const BOT = () => `<svg viewBox="0 0 60 60">${el(22, 34, 17, 17, '#fff')}${el(41, 30, 14, 14, '#fff')}${el(30, 18, 12, 12, '#fff')}${el(36, 42, 11, 11, '#F0FAFF')}${el(17, 28, 4, 4, '#CDEBF7')}${el(42, 25, 3, 3, '#CDEBF7')}</svg>`;
const GIOT = `<svg viewBox="0 0 20 28">${p('M10 0C20 14 20 28 10 28C0 28 0 14 10 0Z', '#4DB7EA')}${el(7, 18, 2.4, 4, '#fff', 'opacity=".8"')}</svg>`;
const THAN = 'M14 16H236C236 62 212 92 178 92H72C38 92 14 62 14 16Z';
T.tam = async c => {
  const s = c.st, u = M.u; if (!s.v) { s.v = ['be', ...tron(['heo', 'gau', 'cho', 'voi', 'truc', 'sutu', 'cuu', 'meo']).slice(0, 2)]; s.i = 0; }
  san.style.background = 'linear-gradient(#8FE0EA,#C9F3EC)';
  const by = M.H * (M.L ? .87 : .8), tw = Math.min(M.L ? 98 * u : 93 * u, M.W * .94), th = tw * .42, tx = M.W / 2, ty = by - th * .44, mep = ty - th * .38;
  nen(`<div style="inset:0"><svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMin slice">${Array.from({ length: 90 }, (_, i) => `<rect x="${(i % 10) * 104 - 20}" y="${Math.floor(i / 10) * 104 + 6}" width="94" height="94" rx="20" fill="#fff" opacity="${[.2, .3, .16, .38, .22][(i * 7) % 5]}"/>`).join('')}</svg></div>` +
    (M.L ? dat(M.W * .11, M.H * .34, 34 * u, 34 * u, `<svg viewBox="0 0 120 120">${el(60, 60, 57, 57, '#fff')}<clipPath id="tr"><circle cx="60" cy="60" r="46"/></clipPath><g clip-path="url(#tr)"><rect width="120" height="120" fill="#7FCBEF"/>${el(40, 44, 16, 9, '#fff')}${el(54, 40, 12, 9, '#fff')}${el(60, 118, 60, 34, '#5DB67A')}</g>${st('M60 6a54 54 0 1 1 0 108a54 54 0 1 1 0 -108', '#4FA3E0', .8, 3)}</svg>`) : '') +
    `<div style="left:0;right:0;top:${by}px;bottom:0;background:linear-gradient(#52B5BE,#3A97A3)"></div><div style="left:0;right:0;top:${by}px;height:${1.6 * u}px;background:#fff"></div>` + dat(tx, by + 3 * u, tw * .96, 9 * u, `<svg viewBox="0 0 200 20" preserveAspectRatio="none">${el(100, 10, 99, 9, '#40204a', 'opacity=".16"')}</svg>`));
  const lopT = nen(''); lopT.style.zIndex = 28;
  /* bồn kính: nước nằm trước bạn, trong suốt, có sóng */
  const bon = new Vat(`<svg viewBox="0 0 250 105"><defs><linearGradient id="nk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5CCBF2" stop-opacity=".62"/><stop offset="1" stop-color="#1F8FD0" stop-opacity=".78"/></linearGradient><linearGradient id="kk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".45" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#fff" stop-opacity=".34"/></linearGradient><clipPath id="bk"><path d="${THAN}"/></clipPath></defs>
${p('M42 88L34 103M208 88L216 103', 'none', 'stroke="#FFC83D" stroke-width="10" stroke-linecap="round"')}<g clip-path="url(#bk)"><g class="nuoc" style="transform:translateY(90px)"><g class="song">${p('M-60 24Q-45 17 -30 24T0 24T30 24T60 24T90 24T120 24T150 24T180 24T210 24T240 24T270 24T300 24T330 24V120H-60Z', 'url(#nk)')}${p('M-60 24Q-45 17 -30 24T0 24T30 24T60 24T90 24T120 24T150 24T180 24T210 24T240 24T270 24T300 24T330 24V28Q315 21 300 28T270 28T240 28T210 28T180 28T150 28T120 28T90 28T60 28T30 28T0 28T-30 28T-60 28Z', '#fff', 'opacity=".7"')}</g></g></g>
<path d="${THAN}" fill="url(#kk)" stroke="#fff" stroke-width="3.5" stroke-opacity=".95"/><path d="M27 32C31 56 44 74 62 82" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".75"/><path d="M222 40C219 54 211 67 200 75" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".7"/>
<rect x="5" y="7" width="240" height="17" rx="8.5" fill="#fff" fill-opacity=".62" stroke="#fff" stroke-width="2"/><path d="M16 12.500H234" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg>`, tx, ty, tw, th); bon.e.style.zIndex = 12;
  const nuoc = bon.i.querySelector('.nuoc'); const muc = q => nuoc.style.transform = `translateY(${90 - 82 * q}px)`;
  const vit = new Vat(vat('vit'), tx + tw * .34, mep - 3 * u, 15 * u); vit.i.classList.add('lo'); vit.e.style.zIndex = 11; vit.dat({ s: 0 }); vit.e.style.pointerEvents = 'auto';
  /* vòi nước ở mép phải bồn */
  const vw = 27 * u, vx = Math.min(tx + tw * .4, M.W - vw * .68), voi = new Vat(`<svg viewBox="0 0 100 130">${p('M76 130V52Q76 24 48 24Q24 24 22 48V58', 'none', 'stroke="#fff" stroke-width="22" stroke-linejoin="round"')}${p('M76 130V52Q76 24 48 24Q24 24 22 48V56', 'none', 'stroke="#9DB7D6" stroke-width="14"')}${p('M80 126V52Q79 28 56 21', 'none', 'stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"')}${p('M10 54H34V64H10Z', '#7793B8')}<g class="tayvan">${[0, 60, 120].map(q => `<rect x="69" y="50" width="14" height="50" rx="7" fill="#EF5A47" transform="rotate(${q} 76 75)"/>`).join('')}${el(76, 75, 11, 11, '#FFC83D')}</g></svg>`, vx + vw * .16, mep - vw * .58, vw, vw * 1.3); voi.e.style.zIndex = 10;
  /* bong bóng bay chơi, chạm là vỡ */
  const bb = new Set(); let tb = 2, t0 = performance.now();
  const no = b => { bb.delete(b); AM.fx('pop'); phao(b.x, b.y, 7, 13); b.xoa(); };
  (function v(t) { if (!c.ok()) return; const d = Math.min(.05, Math.max(0, (t - t0) / 1000)); t0 = t; tb -= d;
    if (tb < 0 && bb.size < 5) { tb = 1.7; const w = rnd(8, 14) * u, b = new Vat(`<div class="bb" style="--c:${['#FF9DB5', '#FFD15C', '#9CC8FF', '#D0A8FF'][ri(4)]};border-width:2px"></div>`, tx + rnd(-.46, .46) * tw, mep, w); b.x0 = b.x; b.t = rnd(0, 6); b.e.style.zIndex = 9; cham(b, () => no(b)); bb.add(b); }
    for (const b of bb) { b.t += d; b.y -= 9 * u * d; b.x = b.x0 + Math.sin(b.t * 1.4) * 4 * u; b.ve(); if (b.y < -b.w) { bb.delete(b); b.xoa(); } } requestAnimationFrame(v); })(t0);

  for (; s.i < s.v.length; s.i++) {
    const k = s.v[s.i], ah = Math.min((mep - 9 * u) * 1.46, 100 * u), aw = ah * .833, a = new Vat(thu(k), tx, -ah, aw, ah); a.e.style.zIndex = 5; const ay = mep - ah * .24; muc(0); vit.dat({ s: 0 });
    const td = cham0(5, dau(k)), ong = $('.chamtd'); td(0);
    AM.fx('vut'); await a.toi({ y: ay }, 700, 'nay'); if (!c.ok()) return;
    const P = (x, y) => diem(a, x, y), lop = document.createElement('div'); lop.className = 'nen'; lop.style.zIndex = 8; san.append(lop);
    const them = (o, w, h, html, r = 0) => { const d = document.createElement('div'); d.style.cssText = `left:${o.x - w / 2}px;top:${o.y - h / 2}px;width:${w}px;height:${h}px;transform:rotate(${r}deg)`; d.innerHTML = html; lop.append(d); return { x: o.x, y: o.y, d, m: 1 }; };
    let bun = [[50, 44], [150, 48], [36, 122], [163, 116], [84, 172], [126, 166]].map(q => them(P(...q), aw * .17, aw * .145, BUN, rnd(0, 360))), botx = [], giot = [];
    if (c.dau) { c.dau = false; await AM.noi('i_tam'); if (!c.ok()) return; }

    /* bước 1: vặn vòi ba lần */
    AM.noi('tam0'); voi.i.classList.add('sang');
    await new Promise(r => { let n = 0, ban = false; const f = async () => {
      if (ban) return; ban = true; n++; voi.i.classList.remove('sang'); const g = voi.i.querySelector('.tayvan'); g.style.transform = `rotate(${n * 180}deg)`; AM.fx('cham');
      const w = 4.6 * u, d = document.createElement('div'), y0 = voi.y - vw * .65 + vw * .62; d.className = 'dongnuoc'; d.style.cssText = `left:${voi.x - vw * .28 - w / 2}px;top:${y0}px;width:${w}px;height:${ty + th * .3 - y0}px`; lopT.append(d); muc(n / 3);
      for (let i = 0; i < 5; i++) { AM.fx('nuoc'); await wait(170); } d.remove(); if (!c.ok()) return; if (n === 1) vit.toi({ s: 1 }, 500, 'nay'); ban = false; if (n >= 3) { goiy(null); voi.e.removeEventListener('pointerdown', f); r(); } };
      const h = ev => { ev.preventDefault(); f(); }; voi.e.classList.add('cham'); voi.e.onpointerdown = h; goiy(() => n < 3 ? [{ x: voi.x + vw * .26, y: voi.y + vw * .1 }] : null); });
    voi.e.onpointerdown = null; voi.e.classList.remove('cham'); if (!c.ok()) return; td(1); a.mat('cuoi').dien('nay'); AM.fx('dung'); await wait(700); a.mat('');

    /* các bước xoa: dụng cụ chạy theo ngón tay ở bất cứ đâu */
    const R = aw * .2, lam = (ten, loi, xu, con, dich) => new Promise(r => {
      const z = 28 * u, ho = { x: M.L ? Math.min(M.W - z * .6, tx + tw * .5 + z * .5) : M.W * .8, y: M.L ? M.H * .36 : Math.max(34 * u, a.y - ah * .56) }, d = new Vat(DO[ten], ho.x, ho.y, z); d.e.style.zIndex = 30; d.dat({ s: 0 }).toi({ s: 1 }, 400, 'nay'); d.i.classList.add('sang'); AM.noi(loi); voi.toi({ s: 0 }, 200);
      let xg = false, tt = 0, id = null; const l2 = document.createElement('div'); l2.style.cssText = 'position:absolute;inset:0;z-index:35;touch-action:none;cursor:grab'; san.append(l2);
      const di = ev => {
        if (xg || ev.pointerId !== id) return; goiy(); d.i.classList.remove('sang'); const q = { x: ev.clientX, y: ev.clientY }; d.dat({ ...q, s: 1 }); for (const b of [...bb]) if (cach(b, q) < b.w * .7) no(b); if (cach(vit, q) < 9 * u && !vit.k) { vit.k = 1; vit.dien('nay'); AM.fx('boing'); setTimeout(() => vit.k = 0, 800); }
        xu(q); if (performance.now() - tt > 190) { tt = performance.now(); AM.fx({ xa: 'bot', voi: 'nuoc', khan: 'vut', say: 'gio' }[ten]); }
        if (!con()) { xg = true; goiy(null); l2.remove(); a.dien('nay').mat('cuoi'); AM.fx('dung'); phao(a.x, a.y - ah * .2, 18); d.toi({ s: 0 }, 350).then(() => d.xoa()); setTimeout(() => { a.mat(''); r(); }, 1000); }
      };
      l2.addEventListener('pointerdown', ev => { ev.preventDefault(); if (id !== null) return; id = ev.pointerId; try { l2.setPointerCapture(id); } catch (_) {} a.mat('nham'); di(ev); }); l2.addEventListener('pointermove', di);
      const len = ev => { if (ev.pointerId === id) { id = null; a.mat(''); } }; l2.addEventListener('pointerup', len); l2.addEventListener('pointercancel', len);
      goiy(() => { const q = dich(); return q && [d, q]; });
    });
    const mon = (ds, q, r, n) => ds.filter(b => { if (cach(b, q) < r) { b.m -= n; b.d.style.opacity = Math.max(0, b.m); if (b.m <= .1) { b.d.remove(); return false; } } return true; });
    const hat = (html, w, x, y, dx, dy, ms = 430) => { const t = document.createElement('div'); t.style.cssText = `left:${x - w / 2}px;top:${y}px;width:${w}px;height:${w * 1.5}px`; t.innerHTML = html; lopT.append(t); t.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx}px,${dy}px)`, opacity: .15 }], ms).onfinish = () => t.remove(); };

    /* bước 2: xà phòng, bọt phủ người và phủ mặt nước */
    await lam('xa', 'tam1', q => {
      bun = mon(bun, q, R, .09);
      if (Math.hypot((q.x - a.x) / (aw * .42), (q.y - a.y) / (ah * .42)) < 1 && q.y < mep + 4 * u && botx.length < 34 && !botx.some(b => cach(b, q) < aw * .1)) { const w = rnd(.17, .27) * aw, b = them({ x: q.x + rnd(-2, 2) * u, y: q.y + rnd(-2, 2) * u }, w, w, BOT(), rnd(0, 360)); botx.push(b); b.d.animate([{ scale: 0 }, { scale: 1.2 }, { scale: 1 }], 300); }
    }, () => bun.length, () => bun[0]);
    if (!c.ok()) return; td(2);
    if (botx.length < 8) [[100, 26], [56, 60], [146, 60], [70, 146], [132, 146], [100, 160], [40, 100], [160, 100]].forEach(q => botx.push(them(P(...q), aw * .24, aw * .24, BOT())));
    /* bước 3: vòi sen */
    let tg = 0;
    await lam('voi', 'tam2', q => {
      const g = { x: q.x - 7 * u, y: q.y + 9 * u }; if (performance.now() - tg > 45) { tg = performance.now(); hat(GIOT, 2.6 * u, g.x + rnd(-4, 4) * u, g.y - 3 * u, -5 * u, 26 * u); }
      botx = mon(mon(botx, g, R * 1.15, .14), q, R * .8, .14);
    }, () => botx.length, () => botx[0]);
    if (!c.ok()) return; td(3);
    /* bước 4: lau, rồi bước 5: sấy cho bay hơi nước trên đầu */
    giot = [[62, 70], [140, 70], [40, 108], [160, 108], [72, 142], [128, 142], [100, 158]].map(q => them(P(...q), aw * .1, aw * .13, GIOT));
    await lam('khan', 'tam3', q => { giot = mon(giot, q, R * 1.05, .16); }, () => giot.length, () => giot[0]);
    if (!c.ok()) return; td(4);
    giot = [[58, 34], [84, 20], [116, 20], [142, 34]].map(q => them(P(...q), aw * .13, aw * .17, GIOT)); let hd = a.i.querySelector('.hd');
    await lam('say', 'tam5', q => {
      const t = performance.now(), gz = { x: q.x - 13 * u, y: q.y }; if (t - tg > 70) { tg = t; hat(`<svg viewBox="0 0 40 60"><path d="M36 12Q24 4 14 12T-6 12" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`, 6 * u, q.x - 14 * u, q.y - 5 * u + rnd(-3, 3) * u, -16 * u, 0, 360); }
      const n = giot.length; giot = mon(mon(giot, gz, R * 1.1, .07), q, R, .07); hd.style.rotate = `${Math.sin(t / 60) * 1.6}deg`; if (giot.length < n) { hat(BOT(), 7 * u, gz.x, gz.y - 6 * u, rnd(-5, 5) * u, -18 * u, 700); }
    }, () => giot.length, () => giot[0]);
    if (!c.ok()) return; hd.style.rotate = ''; td(5);

    a.mat('cuoi').dien('mua', 0); AM.fx('xong'); setTimeout(() => AM.fx('lapp'), 700); phao(a.x, a.y - ah * .2, 46, 60); AM.noi('tam4');
    [[8, 20], [192, 24], [20, 150], [182, 150], [100, -22]].forEach((q, i) => { const e = them(P(...q), aw * .17, aw * .17, `<svg viewBox="0 0 40 40">${p('M20 0Q22 18 40 20Q22 22 20 40Q18 22 0 20Q18 18 20 0Z', '#fff')}</svg>`); e.d.animate([{ scale: 0 }, { scale: 1 }, { scale: 0 }], { duration: 900, delay: i * 160, iterations: 3 }); });
    await wait(2900); if (!c.ok()) return; muc(0); vit.toi({ s: 0 }, 300); a.i.classList.remove('mua'); await a.toi({ y: -ah }, 500, 'vao'); a.xoa(); lop.remove(); ong.remove(); voi.toi({ s: 1 }, 300); if (!c.ok()) return;
  }
  c.xong();
};
T.COC = COC;
})();
