/* Ngôi nhà (màn hình chính), sổ nhãn dán, phần thưởng, góc bố mẹ */
(() => {
const { $, M, Vat, keo, goiy, phao, wait, ri, rnd, tron, san, luu, ghi } = K, { thu, dau, vat, cay, st, p, el } = HINH, T = TRO, { nen, dat } = T;
const nut = $('#nut'), phu = $('#phu'), May = window.Native;
AM.S.nhac = luu.nhac; AM.S.giong = luu.giong; const cho = AM.ai(luu.ai);
let phien = 0, dang = null;

const TRON = (m, d) => `<svg viewBox="0 0 100 100">${el(50, 54, 46, 46, '#40204a', 'opacity=".2"')}${el(50, 48, 46, 46, m)}${st('M50 10a38 38 0 1 1 0 76a38 38 0 1 1 0 -76', '#fff', .75, 3)}${d}</svg>`;
const NHA = TRON('#EF5A47', p('M50 22L78 46H71V70Q71 73 68 73H32Q29 73 29 70V46H22Z', '#fff', 'stroke="#fff" stroke-width="4" stroke-linejoin="round"') + p('M43 73V58Q43 52 50 52Q57 52 57 58V73Z', '#EF5A47'));
const LAI = TRON('#4FA857', p('M40 28Q36 26 36 31V66Q36 71 40 68L68 51Q71 48 68 46Z', '#fff', 'stroke="#fff" stroke-width="5" stroke-linejoin="round"'));

/* ===== CỬA SỔ: nền và cảnh nhỏ trong từng ô, tọa độ theo % ===== */
const o = (l, t, w, h) => `<div style="left:${l}%;top:${t}%;width:${w}%;height:${h}%">`;
const O = [
  ['an', 'Cho ăn', '#FFD98F', () => o(12, 12, 76, 74) + dau('gau', 'ha') + '</div>' + o(-5, 78, 110, 40) + `<svg viewBox="0 0 100 40" preserveAspectRatio="none">${p('M0 0H100V40H0Z', '#EF6F58')}</svg></div>` + o(33, 56, 34, 40) + vat('mat') + '</div>'],
  ['bong', 'Bong bóng', '#8ADCEB', () => o(14, 34, 72, 74) + dau('tho', 'cuoi') + '</div>' + [[4, 8, 30, '#FF9DB5'], [66, 4, 26, '#FFD15C'], [70, 48, 24, '#B79CFF']].map(a => `<div style="left:${a[0]}%;top:${a[1]}%;width:${a[2]}%;aspect-ratio:1"><div class="bb" style="--c:${a[3]};border-width:2px"></div></div>`).join('')],
  ['hinh', 'Ghép bóng', '#C3B3EE', () => o(6, 8, 50, 60) + dau('meo', 'sil') + '</div>' + o(42, 40, 56, 64) + dau('meo') + '</div>'],
  ['tron', 'Trốn tìm', '#BDEBD2', () => o(16, 22, 68, 70) + dau('ech') + '</div>' + o(-8, 58, 116, 50) + `<svg viewBox="0 0 200 90" preserveAspectRatio="none">${p('M0 90V40Q14 14 40 28Q56 0 86 18Q110 -6 134 18Q164 4 172 32Q196 26 200 48V90Z', '#4FA564')}${st('M10 56Q20 32 44 40Q58 16 86 32Q110 12 134 32Q156 22 166 44Q182 42 190 56', '#DFFFC9', .7, 3.4)}</svg></div>`],
  ['tau', 'Tàu màu', '#FFC9A0', () => o(-6, 78, 112, 30) + `<svg viewBox="0 0 100 30" preserveAspectRatio="none">${p('M0 4H100V30H0Z', '#7CBF6F')}${p('M0 0H100V4H0Z', '#6A5580')}</svg></div>` + o(12, 16, 78, 66) + T.DAU + '</div>' + o(18, 26, 32, 28) + dau('cho') + '</div>'],
  ['tam', 'Tắm mát', '#A9E3E8', () => o(13, 16, 74, 74) + dau('heo', 'nham') + '</div>' + [[22, 6, 26], [42, 0, 30], [60, 10, 22], [2, 66, 34], [28, 74, 36], [58, 70, 40], [82, 64, 26]].map(a => `<div style="left:${a[0]}%;top:${a[1]}%;width:${a[2]}%;aspect-ratio:1"><svg viewBox="0 0 60 60">${el(30, 30, 28, 28, '#fff')}${el(21, 21, 7, 6, '#D6F0FA')}</svg></div>`).join('')],
  ['dan', 'Gõ đàn', '#9C7FD6', () => o(12, 6, 76, 74) + dau('khi', 'cuoi') + '</div>' + o(4, 66, 92, 36) + `<svg viewBox="0 0 160 60">${T.MD.map((m, i) => `<rect x="${i * 20 + 1}" y="${i * 2.2}" width="17" height="${56 - i * 4.4}" rx="5" fill="${m}"/>`).join('')}</svg></div>`],
  ['mau', 'Tô màu', '#8FD6CC', () => o(12, 12, 76, 74) + dau('truc') + '</div>' + o(0, 66, 100, 40) + `<svg viewBox="0 0 160 60">${['#EF4B45', '#FFC83D', '#3F8FD9', '#4FAE5B', '#FF8DB0'].map((m, i) => `<g transform="translate(${10 + i * 30} ${[10, 2, 8, 0, 9][i]})">${p('M0 16L10 0L20 16V64H0Z', m)}${p('M0 16L10 0L20 16Z', '#FFE9C8')}${p('M6 6L10 0L14 6Z', m)}${p('M14 16H20V64H14Z', '#40204a', 'opacity=".14"')}</g>`).join('')}</svg></div>`]
];
O.push(
  ['lat', 'Lật hình', '#7CCFC6', () => o(4, 20, 50, 48) + T.LUNG + '</div>' + o(46, 42, 52, 50) + T.MAT('cho', 1) + '</div>'],
  ['hung', 'Hứng quả', '#BFE8F2', () => o(-10, -12, 120, 40) + `<svg viewBox="0 0 200 60" preserveAspectRatio="none">${[10, 50, 95, 140, 188].map((x, i) => el(x, 26 + i % 2 * 6, 34, 28, i % 2 ? '#4FA564' : '#69BC72')).join('')}</svg></div>` + o(20, 27, 60, 60) + dau('tho', 'cuoi') + '</div>' + o(4, 26, 25, 25) + vat('tao') + '</div>' + o(73, 32, 24, 24) + vat('dau') + '</div>' + o(10, 78, 80, 34) + `<svg viewBox="0 0 200 60" preserveAspectRatio="none">${p('M10 10H190L174 60H26Z', '#D9963F')}${p('M4 0H196V16H4Z', '#B87526')}</svg></div>`],
  ['kem', 'Làm kem', '#FFD0DD', () => o(30, 50, 40, 58) + T.OC + '</div>' + o(27, 30, 46, 40) + T.VIEN('#9ADFB4') + '</div>' + o(31, 8, 38, 36) + T.VIEN('#FF9DBB') + '</div>' + o(40, -2, 20, 20) + vat('dau') + '</div>'],
  ['do', 'Mặc đồ', '#E3C4F0', () => o(12, 18, 76, 74) + dau('meo') + '</div>' + o(22, 46, 56, 22) + T.DOM.kt[1] + '</div>' + o(26, 8, 48, 32) + T.DOM.vm[1] + '</div>']);
/* năm cảnh của các trò tư duy */
const banh = (m, l, t, w) => o(l, t, w, w) + vat('bong', m) + '</div>';
O.push(
  ['quy', 'Tìm quy luật', '#7ED6BE', () => banh('#EF4B45', 3, 14, 30) + banh('#FFC83D', 27, 8, 30) + banh('#EF4B45', 51, 14, 30) + o(20, 38, 62, 62) + T.SAU + '</div>'],
  ['dem', 'Đếm táo', '#BFE7F6', () => o(-14, -22, 128, 66) + `<svg viewBox="0 0 200 104" preserveAspectRatio="none">${[14, 60, 104, 148, 190].map((x, i) => el(x, 40 + i % 2 * 10, 40, 44, i % 2 ? '#4FA564' : '#69BC72')).join('')}</svg></div>` + [[8, 10, 24], [38, 18, 24], [68, 8, 24], [14, 56, 40], [48, 56, 40]].map(a => o(a[0], a[1], a[2], a[2]) + vat('tao') + '</div>').join('') ],
  ['khac', 'Hình nào khác', '#FFB48A', () => [[6, 8], [52, 8], [6, 52]].map(a => o(a[0], a[1], 42, 42) + dau('ga') + '</div>').join('') + o(48, 48, 50, 50) + dau('truc') + '</div>'],
  ['to', 'To và nhỏ', '#C5CBFA', () => o(-2, 16, 66, 84) + thu('gau') + '</div>' + o(58, 54, 38, 46) + thu('gau') + '</div>'],
  ['xep', 'Ghép tranh', '#8CCBF2', () => { const g = (x, y, m, r) => `<g transform="translate(${x} ${y}) rotate(${r})">${p('M0 0H50V16C62 8 72 16 72 25S62 42 50 34V50H34C42 62 34 72 25 72S8 62 16 50H0Z', m, 'stroke="#fff" stroke-width="4" stroke-linejoin="round"')}</g>`; return o(6, 6, 88, 88) + `<svg viewBox="0 0 150 150">${g(14, 14, '#EF5A47', 0)}${g(136, 14, '#FFC83D', 90)}${g(136, 136, '#4FAE5B', 180)}${g(14, 136, '#9464D6', 270)}</svg></div>`; }]);
O.push(['chu', 'Tô chữ, số', '#FFC6DB', () => ['#F4433F', '#2E8BEA', '#3FBF5F'].map((m, i) => `<div class="kyhieu" style="left:${[2, 47, 24][i]}%;top:${[2, 8, 48][i]}%;color:${m}">${['A', 'b', '3'][i]}</div>`).join('') + o(68, 56, 34, 40) + vat('but') + '</div>']);
O.find(a => a[0] === 'hinh').splice(2, 2, '#BFE6FA', () => o(2, 6, 58, 58) + '<div class="sil">' + vat('buom', 2) + '</div></div>' + o(38, 36, 62, 62) + vat('buom', 2) + '</div>');
/* hai trò bé thích nhất: vẽ chính bé vào ô */
O.find(a => a[0] === 'an')[3] = () => o(8, 0, 84, 76) + dau('be', 'ha') + '</div>' + o(-5, 78, 110, 40) + `<svg viewBox="0 0 100 40" preserveAspectRatio="none">${p('M0 0H100V40H0Z', '#FF7A62')}</svg></div>` + o(0, 56, 38, 42) + vat('pho') + '</div>' + o(35, 66, 30, 32) + vat('dau') + '</div>' + o(63, 56, 36, 42) + vat('kemly') + '</div>';
O.find(a => a[0] === 'tam')[3] = () => o(12, 2, 76, 72) + dau('be', 'cuoi') + '</div>' + o(1, 54, 98, 46) + T.BON + '</div>' + [[10, 47, 20], [26, 43, 24], [46, 46, 20], [62, 42, 24], [78, 48, 18]].map(a => `<div class="bot3" style="left:${a[0]}%;top:${a[1]}%;width:${a[2]}%;height:auto;aspect-ratio:1"></div>`).join('') + o(36, -4, 28, 28) + vat('bongbong') + '</div>';
const NHOM = [['Chăm sóc', ['an', 'tam', 'kem', 'do'], 'nh_cham', '#FF7FA8', p('M50 84C16 60 12 40 20 28C31 14 46 22 50 34C54 22 69 14 80 28C88 40 84 60 50 84Z', '#fff')],
  ['Tư duy', ['chu', 'hinh', 'quy', 'dem', 'khac', 'to', 'xep', 'lat'], 'nh_duy', '#8A6BE0', p('M50 14C70 14 80 28 80 42C80 56 68 60 66 72H34C32 60 20 56 20 42C20 28 30 14 50 14Z', '#fff') + p('M36 77H64V82Q64 90 50 90Q36 90 36 82Z', '#FFD65C')],
  ['Vui chơi', ['mau', 'bong', 'tron', 'hung', 'dan', 'tau'], 'nh_vui', '#F0932B', p('M50 12L61 36L87 39L68 57L73 83L50 70L27 83L32 57L13 39L39 36Z', '#fff', 'stroke="#fff" stroke-width="5" stroke-linejoin="round"')],
  ['Nhãn dán', null, '', '#2FA79B', el(50, 50, 36, 36, '#fff') + el(38, 44, 5, 6, '#2FA79B') + el(62, 44, 5, 6, '#2FA79B') + p('M34 58Q50 76 66 58', 'none', 'stroke="#2FA79B" stroke-width="6" stroke-linecap="round"')]];
const GIONG = ['Kể chuyện', 'Trong trẻo', 'Miền Nam'];

function nha() {
  phien++; dang = null; don(); goiy(null); san.innerHTML = ''; nut.innerHTML = ''; K.do_(); AM.nen(true, 'nha'); veNha();
}
const mep = k => Math.max(0, parseFloat(getComputedStyle(phuMep).getPropertyValue('padding-' + k)) || 0), phuMep = document.createElement('i');
phuMep.style.cssText = 'position:fixed;visibility:hidden;padding:var(--st) var(--sr) var(--sb) var(--sl)'; document.body.append(phuMep);
/* phong cảnh vẽ tay phía sau lớp kính */
const CANH = () => `<svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="tr0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4AA8E8"/><stop offset=".45" stop-color="#9ADFF2"/><stop offset=".75" stop-color="#FFE9C4"/></linearGradient><linearGradient id="d1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD9A8"/><stop offset="1" stop-color="#5DBB7C"/></linearGradient><linearGradient id="d2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6CC777"/><stop offset="1" stop-color="#2F9A62"/></linearGradient></defs>
<rect width="1000" height="1000" fill="url(#tr0)"/>${el(790, 560, 130, 130, '#fff', 'opacity=".3"')}<image href="img/mattroi.webp" x="700" y="470" width="180" height="180"/>
${p('M0 760C120 640 250 650 380 730C520 630 700 640 1000 740V1000H0Z', '#A9DDD0')}${p('M0 820C180 700 380 760 520 800C700 720 860 730 1000 790V1000H0Z', 'url(#d1)')}
<image href="img/nha.webp" x="590" y="650" width="190" height="190"/><image href="img/cauvong.webp" x="60" y="430" width="260" height="260" opacity=".85"/>
${[[60, 640, 190], [205, 690, 120], [440, 690, 130], [800, 650, 180], [925, 690, 110]].map(([x, y, w]) => `<image href="img/cayxanh.webp" x="${x}" y="${y}" width="${w}" height="${w}"/>`).join('')}
${p('M0 880C220 790 420 850 600 870C780 830 900 840 1000 860V1000H0Z', 'url(#d2)')}${[[40, 890], [170, 868], [320, 890], [520, 906], [690, 884], [820, 900], [930, 880]].map(([x, y], i) => `<image href="img/${['hoa', 'hoacuc', 'huongduong'][i % 3]}.webp" x="${x}" y="${y}" width="62" height="62"/>`).join('')}</svg>`;
const KHI = vat('dieu');
function veNha() {
  const { W, H, L, u } = M, mt = mep('top'), mb = mep('bottom'), ml = mep('left'), mr = mep('right'); let nh = Math.min(2, luu.nhom || 0);
  san.style.background = '#9ADFF2';
  nen(`<div style="inset:0">${CANH()}</div>` + [[L ? .3 : .06, L ? .1 : .27, 22], [L ? .8 : .97, L ? .3 : .24, 17]].map(a => dat(W * a[0], H * a[1], a[2] * u, a[2] * u * .5, HINH.may('#fff'))).join('') + (L ? dat(W * .955, H * .4, 15 * u, 20 * u, KHI) : dat(W * .62, H * .06 + mt, 13 * u, 18 * u, KHI)));
  /* bé đứng vẫy, chạm vào thì chào */
  const bh = L ? Math.min(H * .72, W * .3) : Math.min(H * .25, W * .52), bw = bh * .833, be = new Vat(thu('be'), L ? ml + Math.max(bw * .5, W * .125) : W * .3, L ? H - mb - bh * .47 : mt + bh * .56 + 2 * u, bw, bh); be.e.style.zIndex = 3;
  K.cham(be, () => { AM.noi(['be', 'hello'][ri(2)]); be.mat('cuoi').dien('nay'); phao(be.x, be.y - bh * .1, 14, 26); setTimeout(() => be.mat(''), 1700); });
  const ten = document.createElement('div'); ten.className = 'ten'; const tl = L ? { x: be.x, y: Math.max(mt + 4 * u, (H - mb - bh * .97) * .5), w: W * .25 } : { x: W * .7, y: mt + bh * .72, w: W * .5 };
  ten.style.cssText = `left:${tl.x - tl.w / 2}px;top:${tl.y}px;width:${tl.w}px;font-size:${L ? Math.min(12 * u, W * .042) : 9.6 * u}px;transform:translateY(-50%)`; ten.innerHTML = 'Nhà<br>Thú Bông'; san.append(ten);
  /* thanh dưới bằng kính, có viên kính trượt */
  const dh = L ? Math.min(19 * u, 118) : Math.min(21 * u, 124), x1 = L ? ml + W * .25 : ml + 3 * u, dw = L ? W - mr - 3 * u - x1 : W - mr - 3 * u - x1, dy = H - mb - dh - 2.5 * u, dk = document.createElement('div');
  dk.className = 'kinh thanh'; dk.setAttribute('role', 'tablist'); dk.style.cssText = `left:${x1}px;top:${dy}px;width:${dw}px;height:${dh}px;border-radius:${dh / 2}px;font-size:${Math.min(L ? dh * .25 : dw * .042, 23)}px`;
  dk.innerHTML = `<div class="vien"></div>` + NHOM.map((n, i) => `<button role="tab" aria-label="${n[0]}"><svg viewBox="0 0 100 100">${el(50, 50, 50, 50, n[3])}<g transform="translate(14 14) scale(.72)">${n[4]}</g></svg><span>${n[0]}</span></button>`).join(''); san.append(dk);
  const luoi = document.createElement('div'); luoi.className = 'luoi'; san.append(luoi);
  const gy0 = L ? mt + 2.5 * u : mt + bh * 1.08 + 2 * u, vung = { x: x1, y: gy0, w: dw - (L ? Math.max(0, 64 + mr - 3 * u) : 0), h: dy - gy0 - 2.5 * u };
  const bay = (dau0) => {
    const ds = NHOM[nh][1], n = ds.length, tl = 1.12; let tot = [0]; for (let q = 1; q <= n; q++) { const r = Math.ceil(n / q), g = 2.6 * u, w = Math.min((vung.w - g * (q - 1)) / q, ((vung.h - g * (r - 1)) / r) / tl); if (w > tot[0] + .5) tot = [w, q, r, g]; }
    let [w, q, r, g] = tot; w = Math.min(w, L ? 74 * u : 50 * u); const h = w * tl, x0 = vung.x + vung.w / 2, y0 = vung.y + (vung.h - r * h - (r - 1) * g) / 2;
    luoi.innerHTML = ''; ds.forEach((k, i) => {
      const [, t, mau, ve] = O.find(a => a[0] === k), hg = Math.floor(i / q), sl = hg === r - 1 ? n - q * (r - 1) : q, b = document.createElement('button'); b.className = 'kinh o'; b.dataset.k = k; b.setAttribute('aria-label', t);
      b.style.cssText = `left:${x0 - (sl * w + (sl - 1) * g) / 2 + (i % q) * (w + g)}px;top:${y0 + hg * (h + g)}px;width:${w}px;height:${h}px;border-radius:${w * .2}px;font-size:${Math.min(w * .128, w * .9 / t.length * 1.75)}px`;
      b.innerHTML = `<div class="trong" style="background:linear-gradient(160deg,#ffffff88,transparent 60%),${mau};border-radius:${w * .15}px">${ve()}</div><b>${t}</b>`;
      b.animate([{ opacity: 0, transform: 'translateY(14%) scale(.9)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: i * 35, easing: 'cubic-bezier(.2,1.3,.4,1)', fill: 'backwards' });
      b.addEventListener('click', () => { AM.fx('boing'); b.animate([{ transform: 'none' }, { transform: 'scale(1.1)' }], 180); setTimeout(() => choi(k), 170); }); luoi.append(b);
    });
    dk.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-selected', i === nh)); dk.firstChild.style.transform = `translateX(${nh * 100}%)`;
  };
  dk.querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => { AM.fx('cham'); if (i === 3) return soNhan(); if (i !== nh) { nh = luu.nhom = i; ghi(); bay(); } AM.noi(NHOM[i][2]); }));
  bay();
  /* góc bố mẹ: phải giữ 1,6 giây */
  const g = document.createElement('button'); g.className = 'goc kinh'; g.setAttribute('aria-label', 'Góc bố mẹ, nhấn giữ để mở');
  g.innerHTML = `<svg viewBox="0 0 100 100"><circle class="v2" cx="50" cy="50" r="44" fill="none" stroke="#EF5A47" stroke-width="8" transform="rotate(-90 50 50)"/>${[0, 45, 90, 135].map(a => `<rect x="44" y="21" width="12" height="58" rx="5" fill="#4A3560" transform="rotate(${a} 50 50)"/>`).join('')}${el(50, 50, 21, 21, '#4A3560')}${el(50, 50, 9, 9, '#fff')}</svg>`;
  const mh = document.createElement('div'); mh.className = 'meo-goc'; mh.textContent = 'Bố mẹ nhấn giữ để mở'; let t;
  giu(g, 1600, boMe, () => { mh.classList.add('mo'); clearTimeout(t); t = setTimeout(() => mh.classList.remove('mo'), 1800); }); san.append(mh, g);
}
function giu(b, ms, fn, ngan) {
  let t = 0; const bd = e => { e.preventDefault(); b.classList.add('dangiu'); clearTimeout(t); t = setTimeout(() => { t = 0; b.classList.remove('dangiu'); fn(); }, ms); }, kt = () => { if (t) { clearTimeout(t); t = 0; ngan && ngan(); } b.classList.remove('dangiu'); };
  b.addEventListener('pointerdown', bd); ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => b.addEventListener(n, kt)); b.addEventListener('contextmenu', e => e.preventDefault());
  b.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.repeat) fn(); });
}

/* ===== CHẠY MỘT TRÒ ===== */
const BAI = { an: 'an', kem: 'an', hung: 'an', dem: 'an', tam: 'tam', bong: 'tam', hinh: 'buom', chu: 've', mau: 've', xep: 've', quy: 'nghi', khac: 'nghi', to: 'nghi', lat: 'nghi', do: 'nha', tron: 'nha', tau: 'nha' };
let dl = []; const don = () => { dl.forEach(f => f()); dl = []; };
function choi(k, st0) {
  const id = ++phien; don(); goiy(null); AM.im(); san.innerHTML = ''; K.do_(); phu.className = ''; phu.innerHTML = '';
  AM.nen(k !== 'dan', BAI[k]);
  const c = { st: st0 || {}, dau: !st0, don: dl, ok: () => id === phien, xong: () => { if (id === phien) thuong(k); } }; dang = { k, c };
  nutNha(); AM.mo(); T[k](c);
}
function nutNha() { nut.innerHTML = `<button class="tron" aria-label="Về nhà">${NHA}</button>`; nut.firstChild.addEventListener('click', () => { AM.im(); AM.fx('cham'); nha(); }); }

/* ===== NHÃN DÁN ===== */
const veNhan = k => `<svg viewBox="0 0 120 120">${el(60, 63, 56, 56, '#40204a', 'opacity=".16"')}${el(60, 60, 56, 56, '#fff')}${el(60, 60, 48, 48, ['#FFE3A6', '#CDEFF5', '#FFD3DE', '#D9F2C8', '#E4D8FA'][k.length * 7 % 5])}${st('M60 9a51 51 0 1 1 0 102a51 51 0 1 1 0 -102', '#D9B27C', .8, 2.6)}</svg><div style="position:absolute;inset:${HINH.THU.includes(k) ? '14% 14% 20%' : '22%'}">${HINH.THU.includes(k) ? dau(k) : vat(k)}</div>`;
async function thuong(k) {
  const co = new Set(luu.nhan.map(n => n.k)), kho = [...HINH.THU, 'sao', 'tim', 'oto', 'thuyen', 'vit', 'qua', 'hoa', 'nam', 'buom', 'trang', 'non', 'dau', 'tao', 'dua', 'buom2', 'buom4', 'buom5', 'buom7', 'khunglong', 'cavoi', 'kylan', 'rua', 'cu', 'tenlua', 'cauvong', 'gaubong', 'cupcake', 'kemly', 'caheo', 'huou', 'canhcut'], moi = tron(kho.filter(x => !co.has(x)))[0] || kho[ri(kho.length)];
  luu.nhan.push({ k: moi, x: rnd(.12, .88), y: rnd(.24, .84) }); if (luu.nhan.length > 40) luu.nhan.shift(); ghi(); goiy(null); dang = { k, thuong: 1 };
  const id = ++phien; don(); nut.innerHTML = '';
  phu.innerHTML = `<div class="thuong"><div class="quay"></div><div class="nd"><div style="position:relative;width:100%;height:100%">${veNhan(moi)}</div></div><div class="hai"><button aria-label="Chơi lại">${LAI}</button><button aria-label="Về nhà">${NHA}</button></div></div>`; phu.className = 'mo t';
  const [a, b] = phu.querySelectorAll('button'); a.onclick = () => { AM.fx('cham'); choi(k); }; b.onclick = () => { AM.im(); AM.fx('cham'); phu.className = ''; phu.innerHTML = ''; nha(); };
  AM.fx('xong'); await wait(250); if (id === phien) await AM.noi('thuong'); if (id === phien) await wait(150); if (id === phien) AM.noi(moi.replace(/\d$/, ''));
}
function soNhan() {
  const id = ++phien; don(); dang = { so: 1 }; goiy(null); san.innerHTML = ''; K.do_(); nutNha(); const u = M.u; san.style.background = '#FFF0D0';
  nen(`<div style="inset:0"><svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">${p('M0 0H1000V600H0Z', '#FFE9BE')}${Array.from({ length: 13 }, (_, i) => p(`M${i * 80} 0H${i * 80 + 40}V600H${i * 80}Z`, '#FFF3D9')).join('')}</svg></div><div style="left:0;right:0;bottom:0;height:18%;background:#C98A55"></div><div style="left:0;right:0;bottom:18%;height:${2.2 * u}px;background:#fff"></div>` + dat(M.W / 2, M.H * .9, Math.min(M.W * .8, 120 * u), 17 * u, `<svg viewBox="0 0 200 40" preserveAspectRatio="none">${el(100, 20, 99, 19, '#EF7F9E')}${el(100, 20, 84, 14, 'none', 'stroke="#fff" stroke-width="2" stroke-dasharray="6 6"')}</svg>`));
  if (!luu.nhan.length) { const a = new Vat(thu('ga'), M.W / 2, M.H * .56, 46 * u, 55 * u); a.e.style.zIndex = 2; a.i.classList.add('nhun'); [[.24, .4], [.76, .4], [.17, .68], [.83, .68]].forEach(q => { const v = new Vat(`<svg viewBox="0 0 120 120">${el(60, 60, 54, 54, '#fff', 'opacity=".45"')}<circle cx="60" cy="60" r="54" fill="none" stroke="#D9A866" stroke-width="4" stroke-dasharray="10 10"/></svg>`, M.W * q[0], M.H * q[1], 24 * u); }); }
  const z = Math.min(26 * u, Math.sqrt(M.W * M.H / Math.max(8, luu.nhan.length)) * .62); let zi = 10;
  luu.nhan.forEach((n, i) => { const v = new Vat(veNhan(n.k), n.x * M.W, n.y * M.H, z); v.e.style.zIndex = zi; v.dat({ s: 0 }).toi({ s: 1 }, 350, 'nay', i * 40); keo(v, { bat: () => { v.e.style.zIndex = ++zi; AM.noi(n.k.replace(/\d$/, '')); }, tha: () => { v.x = Math.min(M.W - z * .4, Math.max(z * .4, v.x)); v.y = Math.min(M.H - z * .4, Math.max(z * .4, v.y)); v.ve(); v.dien('nay'); n.x = v.x / M.W; n.y = v.y / M.H; ghi(); } }); });
  AM.noi('i_dan2');
}

/* ===== GÓC BỐ MẸ VÀ GIỜ NGHỈ ===== */
let phut0 = Date.now();
/* ===== ẢNH CỦA BÉ: bố mẹ chọn ảnh, kéo và phóng cho mặt vừa khung bầu dục; ảnh chỉ lưu trong máy ===== */
const luuBe = b => { try { localStorage.setItem('ntb-be', JSON.stringify(b)); } catch (e) { return false; } window.BE = b.t ? b : null; return true; };
function chonAnh(loai) {
  const f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.style.display = 'none'; document.body.append(f);
  f.onchange = () => { const t = f.files[0]; f.remove(); if (!t) return; const d = new FileReader(); d.onload = () => { const a = new Image(); a.onload = () => catAnh(a, loai); a.onerror = () => boMe('Máy không mở được ảnh này. Bố mẹ chọn ảnh khác nhé.'); a.src = d.result; }; d.readAsDataURL(t); }; f.click();
}
function catAnh(a, loai) {
  const ng0 = innerWidth > innerHeight && innerHeight < 560, vw = Math.min(300, innerWidth - 90, (innerHeight - (ng0 ? 110 : 330)) * .75), vh = vw * 372 / 312, S = Math.min(vw * 1.25, innerWidth - 70), kh = vh * 1.12;
  phu.innerHTML = `<section class="the kinh ${ng0 ? 'ngang' : ''}" role="dialog" aria-label="Căn ảnh"><h2>${loai === 'c' ? 'Mặt cười của bé' : 'Mặt của bé'}</h2><div class="cat" style="width:${S}px;height:${kh}px"><canvas width="${S * 2}" height="${kh * 2}"></canvas></div><div class="dong khongke"><span>Phóng to</span><input type="range" min="0" max="100" value="0" aria-label="Phóng to"></div><p>Kéo ảnh cho mặt bé nằm vừa trong khung, từ trán tới cằm.</p><div class="cuoi-the"><button class="nutchu" id="hh">Thôi</button><button class="nutchu ch" id="ll">Dùng ảnh này</button></div></section>`; phu.className = 'mo';
  const cv = phu.querySelector('canvas'), x = cv.getContext('2d'), rg = phu.querySelector('input'), k0 = Math.max(vw / a.width, vh / a.height); let k = k0, cx = a.width / 2, cy = a.height * .42;
  const ve = () => { const hw = vw / 2 / k, hh = vh / 2 / k; cx = Math.min(a.width - hw, Math.max(hw, cx)); cy = Math.min(a.height - hh, Math.max(hh, cy)); x.setTransform(2, 0, 0, 2, 0, 0); x.fillStyle = '#2C2340'; x.fillRect(0, 0, S, kh); x.drawImage(a, S / 2 - cx * k, kh / 2 - cy * k, a.width * k, a.height * k); x.fillStyle = 'rgba(44,35,64,.62)'; x.beginPath(); x.rect(0, 0, S, kh); x.ellipse(S / 2, kh / 2, vw / 2, vh / 2, 0, 0, 7); x.fill('evenodd'); x.strokeStyle = '#fff'; x.lineWidth = 3; x.beginPath(); x.ellipse(S / 2, kh / 2, vw / 2, vh / 2, 0, 0, 7); x.stroke(); };
  const zoom = q => { k = Math.min(k0 * 12, Math.max(k0, q)); rg.value = Math.log(k / k0) / Math.log(12) * 100; ve(); }; rg.oninput = () => { k = k0 * 12 ** (rg.value / 100); ve(); };
  const ng = new Map(); cv.onpointerdown = e => { e.preventDefault(); cv.setPointerCapture(e.pointerId); ng.set(e.pointerId, [e.clientX, e.clientY]); };
  cv.onpointermove = e => { const c = ng.get(e.pointerId); if (!c) return; const m = [e.clientX, e.clientY], kia = [...ng].find(q => q[0] !== e.pointerId), n = ng.size; cx -= (m[0] - c[0]) / k / n; cy -= (m[1] - c[1]) / k / n; if (kia) { const d = q => Math.hypot(q[0] - kia[1][0], q[1] - kia[1][1]); zoom(k * d(m) / (d(c) || 1)); } else ve(); ng.set(e.pointerId, m); };
  cv.onpointerup = cv.onpointercancel = e => ng.delete(e.pointerId); cv.onwheel = e => { e.preventDefault(); zoom(k * Math.exp(-e.deltaY / 400)); }; ve(); zoom(k0 * 1.3);
  $('#hh').onclick = () => boMe(); $('#ll').onclick = () => {
    const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 312; c.height = 372; const q = 312 / vw; g.drawImage(a, 156 - cx * k * q, 186 - cy * k * q, a.width * k * q, a.height * k * q);
    /* viền bầu dục mềm */
    g.globalCompositeOperation = 'destination-in'; g.setTransform(156, 0, 0, 186, 156, 186); const r = g.createRadialGradient(0, 0, 0, 0, 0, 1); r.addColorStop(.93, '#000'); r.addColorStop(1, 'transparent'); g.fillStyle = r; g.fillRect(-1, -1, 2, 2);
    const anh = c.toDataURL('image/webp', .9), cu = window.BE || {}, moi = loai === 'c' ? { ...cu, c: anh } : { t: anh, c: cu.tu ? cu.c : undefined, tu: 1 };
    if (loai !== 'c') { const s = document.createElement('canvas'), z = Math.min(a.width, a.height, vh / k * 1.7), y = s.getContext('2d'); s.width = s.height = 600; const lx = Math.min(a.width - z, Math.max(0, cx - z / 2)), ly = Math.min(a.height - z, Math.max(0, cy - z * .42)); y.drawImage(a, lx, ly, z, z, 0, 0, 600, 600); moi.x = s.toDataURL('image/jpeg', .84); }
    boMe(luuBe(moi) ? 'Đã lưu ảnh trong máy này.' : 'Máy hết chỗ lưu nên ảnh chưa lưu được.'); };
}
function boMe(tin) {
  const gat = (id, ten, on) => `<div class="dong"><span id="l${id}">${ten}</span><button class="gat" role="switch" id="${id}" aria-labelledby="l${id}" aria-checked="${on}"></button></div>`;
  phu.innerHTML = `<section class="the kinh" role="dialog" aria-label="Góc bố mẹ"><h2>Góc bố mẹ</h2>${tin ? `<p role="status"><strong>${tin}</strong></p>` : ''}<div class="dong"><span class="anhbe"><i>${dau('be')}</i>${window.BE && BE.c ? `<i>${dau('be', 'cuoi')}</i>` : ''}Ảnh của bé</span><div class="chon"><button id="a1">${window.BE ? 'Đổi ảnh' : 'Chọn ảnh'}</button>${window.BE ? '<button id="a2">Ảnh cười</button><button id="a3">Bỏ ảnh</button>' : ''}</div></div><p class="nho">Ảnh bố mẹ chọn chỉ lưu trong máy này, không gửi đi đâu.</p>${gat('gn', 'Nhạc nền', luu.nhac)}${gat('gg', 'Giọng đọc', luu.giong)}
<div class="dong"><span>Chọn giọng</span><div class="chon" id="ai">${GIONG.map((t, i) => `<button data-g="${i + 1}" aria-pressed="${luu.ai === i + 1}">${t}</button>`).join('')}</div></div>
<div class="dong"><span>Nhắc nghỉ sau</span><div class="chon">${[0, 10, 15, 20, 30].map(n => `<button data-n="${n}" aria-pressed="${luu.nghi === n}">${n ? n + ' phút' : 'Tắt'}</button>`).join('')}</div></div>
${May && May.ghim ? '<div class="dong"><span>Giữ bé ở trong app</span><button class="nutchu" id="gh">Ghim màn hình</button></div>' : ''}
<p>${May && May.ghim ? 'Khi đã ghim, bé không thoát ra ngoài được. Muốn bỏ ghim, giữ cùng lúc nút Quay lại và Đa nhiệm, hoặc vuốt từ đáy lên rồi giữ. ' : 'Để bé không thoát ra ngoài trên iPhone: Cài đặt, Trợ năng, Truy cập được hướng dẫn. '}Không quảng cáo, không thu thập thông tin.${May ? ' Chơi được khi không có mạng.' : document.querySelector('link[rel=manifest]') ? ' Mở một lần khi có mạng, sau đó chơi được cả khi mất mạng.' : ''}</p><p style="font-size:13px">Hình: Fluent Emoji (MIT). Nhạc cụ: FluidR3 (MIT). Giọng: VieNeu-TTS (Apache 2.0).</p>
<div class="cuoi-the"><button class="nutchu ch" id="xg">Xong</button></div></section>`; phu.className = 'mo';
  $('#gn').onclick = e => { luu.nhac = AM.S.nhac = !luu.nhac; e.currentTarget.setAttribute('aria-checked', luu.nhac); AM.mo(); AM.nen(true); ghi(); };
  $('#gg').onclick = e => { luu.giong = AM.S.giong = !luu.giong; e.currentTarget.setAttribute('aria-checked', luu.giong); AM.mo(); ghi(); if (luu.giong) AM.noi('hello'); else AM.im(); };
  phu.querySelectorAll('[data-g]').forEach(b => b.onclick = async () => { AM.mo(); luu.ai = +b.dataset.g; ghi(); phu.querySelectorAll('[data-g]').forEach(q => q.setAttribute('aria-pressed', q === b)); await AM.ai(luu.ai); if (luu.ai === +b.dataset.g) AM.noi('hello'); });
  phu.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { luu.nghi = +b.dataset.n; phut0 = Date.now(); ghi(); phu.querySelectorAll('[data-n]').forEach(q => q.setAttribute('aria-pressed', q === b)); });
  $('#a1').onclick = () => chonAnh('t'); if ($('#a2')) { $('#a2').onclick = () => chonAnh('c'); $('#a3').onclick = () => { luuBe({}); boMe('Đã bỏ ảnh, bạn nhỏ dùng mặt vẽ.'); }; }
  if ($('#gh')) $('#gh').onclick = () => May.ghim(); $('#xg').onclick = () => { phu.className = ''; phu.innerHTML = ''; nha(); };
}
function nghi() {
  nha(); AM.nen(false); AM.mo(); dang = { nghi: 1 };
  phu.innerHTML = `<div class="nguc">${thu('tho', { cls: 'nham' })}<h2>Bé nghỉ mắt một chút nhé</h2><button class="giu">Bố mẹ giữ 2 giây để chơi tiếp</button></div>`; phu.className = 'mo'; phu.style.background = '#3E3563';
  giu(phu.querySelector('.giu'), 2000, () => { phu.style.background = ''; phu.className = ''; phu.innerHTML = ''; phut0 = Date.now(); nha(); }); AM.noi('nghi');
}
let an0 = 0; document.addEventListener('visibilitychange', () => { if (document.hidden) an0 = Date.now(); else if (an0) { phut0 += Date.now() - an0; an0 = 0; } });
setInterval(() => { if (luu.nghi && !document.hidden && !phu.className && Date.now() - phut0 > luu.nghi * 60000) nghi(); }, 4000);

/* xoay màn hình: vẽ lại đúng chỗ đang chơi */
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (innerWidth === M.W && innerHeight === M.H) return; K.do_(); if (dang && (dang.thuong || dang.nghi)) return; if (dang && dang.c) choi(dang.k, dang.c.st); else if (dang && dang.so) soNhan(); else nha(); }, 180); });
addEventListener('contextmenu', e => e.preventDefault()); document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('dblclick', e => e.preventDefault());
let mo1 = 0; addEventListener('pointerdown', () => { AM.mo(); if (!mo1) { mo1 = 1; AM.nen(!(dang && dang.k === 'dan')); } }, true);
/* nút Quay lại của Android: trả về true nếu đã xử lý trong app */
window.quayLai = () => { if (dang && dang.nghi) return true; if (phu.className) { phu.className = ''; phu.innerHTML = ''; nha(); return true; } if (dang) { AM.im(); nha(); return true; } return false; };
window.NHA = { choi, nha, soNhan, thuong, boMe, nghi };

const goi = () => { nha(); const h = location.hash.slice(1); if (T[h] && O.some(a => a[0] === h)) choi(h); };
(document.fonts ? Promise.race([document.fonts.load('800 20px Grand', 'Nhà Thú Bông'), wait(1200)]) : Promise.resolve()).then(goi, goi);
if (May) { AM.mo(); setTimeout(async () => { AM.nen(true); await cho; if (!dang) AM.noi('hello'); }, 900); }
if ('serviceWorker' in navigator && document.querySelector('link[rel=manifest]')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
