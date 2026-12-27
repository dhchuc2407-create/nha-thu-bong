/* Hình: thú bông 3D có mắt miệng cử động (đầu là ảnh img/d-*.webp, thân vẽ SVG) và đồ vật 3D (img/*.webp). Mỗi hàm trả về chuỗi SVG. */
(() => {
const st = () => '';
const el = (x, y, a, b, f, m = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${m}/>`;
const p = (d, f, m = '') => `<path d="${d}" fill="${f}" ${m}/>`;

/* ===== THÚ BÔNG, khung -20 -44 240 288. l sáng, c chính, d tối, b bụng; e = [mắt trái, mắt phải, y] và my = miệng, theo khung ảnh đầu 250 ===== */
const BODY = 'M100 128C142 128 160 164 158 198C156 226 134 234 100 234C66 234 44 226 42 198C40 164 58 128 100 128Z';
const X = q => (-2.5 + .82 * q).toFixed(1), Y = q => (-31 + .82 * q).toFixed(1);
/* mắt to long lanh, chớp được; ez là mắt cười */
const mat = (x1, x2, y, r = 9.6) => `<g class="ey">${[x1, x2].map(x => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.22}" fill="url(#g-mat)"/><circle cx="${+x + r * .32}" cy="${y - r * .48}" r="${r * .38}" fill="#fff"/><circle cx="${x - r * .34}" cy="${+y + r * .52}" r="${r * .19}" fill="#fff" opacity=".8"/>`).join('')}</g><g class="ez" fill="none" stroke="#33203C" stroke-width="5.4" stroke-linecap="round">${[x1, x2].map(x => `<path d="M${x - 10} ${+y + 4}Q${x} ${y - 10} ${+x + 10} ${+y + 4}"/>`).join('')}</g>`;
const cheeks = (c = '#FF6F91', x = 54, y = 100) => el(100 - x, y, 13, 9, 'url(#g-ma)') + el(100 + x, y, 13, 9, 'url(#g-ma)');
/* miệng: mc ngậm, mo há (lưỡi và răng) */
const mouth = (y = 118, w = 1, kin) => `<g transform="translate(100 ${y})">${kin ? '' : `<path class="mc" d="M${-12 * w} 0Q${-6 * w} 9 0 1Q${6 * w} 9 ${12 * w} 0" fill="none" stroke="#4A2436" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>`}
<g class="mo" transform="scale(${w} 1)"><path d="M-19 -4Q0 3 19 -4Q23 24 0 26Q-23 24 -19 -4Z" fill="url(#g-mieng)"/><path d="M-14 -2.500Q0 2 14 -2.500L13 3.500Q0 7 -13 3.500Z" fill="#fff"/><path d="M-13 17Q0 8 13 17Q8 25.5 0 25.500Q-8 25.5 -13 17Z" fill="url(#g-luoi)"/></g></g>`;

const T = {
  gau: { l: '#A87A66', c: '#83594B', d: '#5B2F45', b: '#F6CD9A', e: [94, 156, 128], my: 172, tail: 2 },
  truc: { l: '#6F68A8', c: '#4F4A84', d: '#2F2A5C', b: '#EDE6FF', e: [93, 157, 129], my: 172, trang: 1 },
  ho: { l: '#FF9A4D', c: '#F5762A', d: '#C43D1E', b: '#EFE6F7', e: [93, 157, 118], my: 180, tail: 1, van: 1 },
  sutu: { l: '#FFC45A', c: '#F9A62B', d: '#D9631E', b: '#FFDDBA', e: [93, 157, 112], my: 176, tail: 1, mw: .85 },
  bo: { hd: 'bosua2', l: '#FFFFFF', c: '#EDE8F5', d: '#B9AFD0', b: '#FFC4C4', e: [94, 157, 112], my: 184, tail: 1, dom: '#4B4756' },
  heo: { l: '#FF9FC4', c: '#FF78AC', d: '#E93E8F', b: '#FFC2D8', e: [90, 160, 126], my: 198, tail: 3, mw: .85 },
  ech: { l: '#5FE6A2', c: '#38CE8A', d: '#1B9A72', b: '#FFD86A', e: 0, my: 164, mw: 1.4, ck: [62, 88] },
  khi: { l: '#8E6257', c: '#6E4740', d: '#46243A', b: '#F5A9A3', e: [101, 149, 120], my: 160, tail: 1, mw: 1.1, ck: [38, 84] },
  cho: { l: '#FFD2A6', c: '#F1B27E', d: '#C97A4E', b: '#FFE7CC', e: [98, 152, 106], my: 168, tail: 1, mw: 1.35, kin: 1 },
  meo: { l: '#FFD04F', c: '#FFB52B', d: '#F0762D', b: '#FFEBB8', e: [92, 158, 144], my: 180, tail: 1, ck: [44, 108] },
  tho: { l: '#FFFFFF', c: '#ECE7F6', d: '#B8ACD6', b: '#FFD3DF', e: [97, 153, 143], my: 180, tail: 2, ck: [46, 106] },
  cao: { l: '#FF9E3D', c: '#FA7E1E', d: '#CF4A17', b: '#FFE6CC', e: [92, 158, 143], my: 181, tail: 4, mw: .9, ck: [50, 108] },
  chuot: { l: '#FFC79A', c: '#F8A973', d: '#DE7853', b: '#FFE6D2', e: [92, 158, 150], my: 191, tail: 1, mw: .85, ck: [46, 114] },
  ga: { l: '#FFE873', c: '#FFCB2E', d: '#F08C1D', b: '#FFF2B0', e: 0, my: 0, ve: () => `<g class="hd">${p('M92 14C74 -4 82 -24 95 -16C98 -32 118 -28 113 -13C128 -14 126 4 108 14Z', 'url(#g-ga)')}${el(100, 78, 84, 74, 'url(#g-ga)')}${el(74, 38, 26, 15, '#fff', 'opacity=".35" transform="rotate(-24 74 38)"')}${cheeks('', 52, 100)}${mat(68, 132, 78, 11)}<path class="mc" d="M80 98Q100 82 120 98Q100 116 80 98Z" fill="url(#g-mo)"/><path class="mc" d="M80 98Q100 104 120 98Q100 116 80 98Z" fill="#D95B12"/><g class="mo"><path d="M79 98Q100 74 121 98Z" fill="url(#g-mo)"/><path d="M80 98H120Q118 124 100 124Q82 124 80 98Z" fill="#D95B12"/><path d="M86 99H114Q111 117 100 117Q89 117 86 99Z" fill="#8C2F45"/></g></g>`, my2: 106 }
};
/* BÉ: bộ đồ khủng long, mặt là ảnh trong window.BE (t thường, h há miệng, c cười); không có ảnh thì vẽ mặt */
T.be = { l: '#8BDCFB', c: '#45B4EA', d: '#2272C8', b: '#FFF3CF', tail: 1, my: 119, nx: 0, ve: () => {
  const B = window.BE, gai = [[30, 58, -58], [62, 26, -28], [100, 14, 0], [138, 26, 28], [170, 58, 58]].map(g => `<g transform="translate(${g[0]} ${g[1]}) rotate(${g[2]})">${p('M-17 12Q-8 -24 0 -26Q8 -24 17 12Z', 'url(#g-gai)')}${p('M4 12Q6 -14 0 -26Q8 -24 17 12Z', '#40204a', 'opacity=".12"')}</g>`).join('');
  const H = 'M100 14C154 14 182 50 182 92C182 134 150 160 100 160C50 160 18 134 18 92C18 50 46 14 100 14Z';
  const matBe = B && B.t ? [['at', B.t], ['ah', B.h || B.c || B.t], ['ac', B.c || B.t]].map(a => `<image class="${a[0]}" href="${a[1]}" x="48" y="27" width="104" height="124"/>`).join('') :
    p('M50 78C50 40 74 27 100 27C126 27 150 40 150 78C140 62 128 58 118 48C104 62 74 60 50 78Z', '#3A2A2A') + cheeks('#FF7F98', 34, 112) + mat(77, 123, 92) + el(100, 105, 4, 3, '#E9A27C') + mouth(117);
  return `<g class="hd">${gai}${p(H, 'url(#g-be)')}${p('M18 92C18 134 50 160 100 160C150 160 182 134 182 92C178 126 146 148 100 148C54 148 22 126 18 92Z', '#40204a', 'opacity=".1"')}${p('M40 56C52 36 74 26 98 25C80 31 58 42 46 64C42 70 36 66 40 56Z', '#fff', 'opacity=".3"')}${el(100, 89, 57, 67, 'url(#g-vien)')}${el(100, 89, 52, 62, '#FFDDBF')}${matBe}</g>`; } };
const TOI = { 1: 'M150 212C182 214 200 196 192 168', 3: 'M150 208C168 212 176 200 166 194C158 190 156 204 170 204C182 204 188 192 184 184', 4: 'M146 214C176 222 200 204 196 172' };
/* o: {cls, noBody, tran} */
const thu = (k, o = {}) => {
  const a = T[k], g = `url(#g-${k})`;
  const body = `<g class="bd">${a.tail === 2 ? el(158, 208, 17, 17, a.b) : a.tail ? `<path class="tl" d="${TOI[a.tail]}" fill="none" stroke="${a.d}" stroke-width="${a.tail === 4 ? 30 : a.tail === 3 ? 7 : 14}" stroke-linecap="round"/>` : ''}
${p(BODY, g)}${el(100, 196, 36, 33, a.b)}${el(94, 184, 22, 14, '#fff', 'opacity=".35"')}${a.van ? p('M46 176Q58 178 64 186Q54 190 43 188ZM154 176Q142 178 136 186Q146 190 157 188ZM43 202Q56 202 61 208Q52 214 45 212ZM157 202Q144 202 139 208Q148 214 155 212Z', '#3A2F5C') : ''}${a.dom ? el(56, 178, 13, 16, a.dom) + el(146, 212, 12, 13, a.dom) : ''}
${el(70, 229, 25, 14, g)}${el(130, 229, 25, 14, g)}${el(66, 224, 11, 5, '#fff', 'opacity=".28"')}${el(126, 224, 11, 5, '#fff', 'opacity=".28"')}
<g class="ar l"><path d="M60 158C46 166 37 178 35 193" fill="none" stroke="${a.c}" stroke-width="26" stroke-linecap="round"/><path d="M55 156C43 163 34 174 31 188" fill="none" stroke="${a.l}" stroke-width="8" stroke-linecap="round" opacity=".75"/></g>
<g class="ar r"><path d="M140 158C154 166 163 178 165 193" fill="none" stroke="${a.c}" stroke-width="26" stroke-linecap="round"/><path d="M137 154C149 160 158 170 162 182" fill="none" stroke="${a.l}" stroke-width="8" stroke-linecap="round" opacity=".6"/></g></g>`;
  const head = a.ve ? a.ve() : `<g class="hd"><image href="img/d-${a.hd || k}.webp" x="-2.5" y="-31" width="205" height="205"/>${cheeks('', ...(a.ck || [54, 96]))}${a.e ? mat(+X(a.e[0]), +X(a.e[1]), +Y(a.e[2])) : `<g class="ey">${[59, 141].map(x => `${el(x, 30, 13.5, 14.5, 'url(#g-mat)')}${el(x + 4, 24, 5, 5, '#fff')}${el(x - 5, 37, 2.2, 2.2, '#fff')}`).join('')}</g><g class="ez">${[59, 141].map(x => el(x, 30, 23, 23, '#3FD593') + `<path d="M${x - 13} 35Q${x} 18 ${x + 13} 35" fill="none" stroke="#33203C" stroke-width="5.4" stroke-linecap="round"/>`).join('')}</g>`}${mouth(+Y(a.my), a.mw || 1, a.kin)}</g>`;
  return `<svg class="thu ${k} ${o.cls || ''}" viewBox="${o.vb || '-20 -44 240 288'}" aria-hidden="true">${o.noBody ? '' : el(100, 238, 70, 8, '#40204a', 'opacity=".18" class="gs"') + body}${head}</svg>`;
};
const dau = (k, cls) => thu(k, { noBody: 1, vb: '-22 -44 244 206', cls });
/* tâm miệng của từng bạn trong khung hình, để biết đưa món ăn vào đâu */
const MIENG = {}; for (const k in T) MIENG[k] = T[k].my2 || (k === 'be' ? 119 : +Y(T[k].my) + 9);

/* ===== ĐỒ VẬT 3D, khung 100 x 100 ===== */
const VAT = 'bachtuoc banchai banhkem banhlat banhmi banhquy banhtrungthu bao bap bapno bo bong bongbong bongcai borua bosua buom1 buom2 buom3 buom4 buom5 buom6 buom7 buom8 but ca cachua cahe caheo cam camap canh canhcut canoc carot casau catim cauvong cavoi caydua caythong cayxanh chanh chaucay cherry chim chuoi co cocdai com comnam cong cu cua cun cup cupcake cuu cuuhoa dabao dahat dao dau daugoi dauha de den dieu doi dongho donut dua duadua dualeo duiga flan gacon gatrong gaubong giay giot guong hacao haicau hama hamburger hoa hoacuc hoadao hocon hongHac huongduong huou kemly keo keomut khanquang khicon khoaichien khoailang khoaitay khunglong kien kinhram kiwi kylan la le lon lua mat mattroi may maybay maycay meocon miy muc muthuatgia nai nam ngua nguavan nguoituyet nha nhim nho no noncoi nonket nuocep o oc ocsen ong optrung ot oto pancake phao pho phomai pizza qua ran rang rong rua sach sao sau soc socola sua tao tauhoa tegiac tenlua thienNga thocon thom thuyen tim tom tomchien traSua trang tre trong tructhang trung trungno vet vietquat vit voi vuongmien xaphong xebuyt xedap xemay xienque xoai xucxich xuong xuongrong'.split(' ');
const TENMAU = { '#EF4B45': 'do', '#FFC83D': 'vang', '#3F8FD9': 'xanh', '#4FAE5B': 'la', '#FF7FA8': 'hong', '#FF8DB0': 'hong', '#FF7FA0': 'hong', '#9464D6': 'tim', '#FF8A33': 'cam', '#9A6238': 'nau' };
const anh = (k, c) => { if (k === 'non') k = 'nonket'; if (k === 'buom') k = 'buom' + (c || 1); else if (c && 'bong tim oto'.includes(k)) k += '-' + (TENMAU[c] || c); return `img/${k}.webp`; };
/* đồ ăn bị cắn n miếng */
let soM = 0;
const can = (k, n) => { const i = 'cn' + ++soM; return `<svg class="vat" viewBox="-4 -4 108 108" aria-hidden="true"><mask id="${i}"><rect x="-10" y="-10" width="120" height="120" fill="#fff"/>${[[82, 14, 26], [58, 24, 22], [92, 46, 24], [34, 22, 24], [66, 58, 24], [22, 46, 20]].slice(0, n * 2).map(a => el(...a, a[2], '#000')).join('')}</mask><g mask="url(#${i})"><image href="${anh(k)}" width="100" height="100"/></g></svg>`; };
const vat = (k, c, cls = '') => `<svg class="vat v-${k} ${cls}" viewBox="-4 -4 108 108" aria-hidden="true"><image href="${anh(k, c)}" width="100" height="100"/></svg>`;

/* ===== CẢNH ===== */
const may = (c = '#fff', o = 1) => `<svg viewBox="0 0 200 100" class="may" opacity="${o}" aria-hidden="true">${p('M30 92C4 92 0 60 26 56C24 30 58 18 74 36C88 6 136 10 138 44C166 34 192 52 186 74C182 90 170 92 160 92Z', 'url(#g-may)')}</svg>`;
const cay = () => `<svg viewBox="0 0 100 160" aria-hidden="true"><image href="img/cayxanh.webp" x="-26" y="4" width="152" height="156" preserveAspectRatio="none"/></svg>`;
const doi = (w, h, d, c, extra = '') => `<svg class="lop" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${p(d, c)}${extra}</svg>`;

/* màu chuyển dùng chung cho mọi hình */
const cau = (id, l, c, d, x = .36, y = .24, r = .85) => `<radialGradient id="${id}" cx="${x}" cy="${y}" r="${r}"><stop offset="0" stop-color="${l}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></radialGradient>`;
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true"><defs>${Object.entries(T).map(([k, a]) => cau('g-' + k, a.l, a.c, a.d)).join('')}
${cau('g-mat', '#6B4A78', '#2A1733', '#160A1E', .4, .8, .9)}${cau('g-mieng', '#B7324F', '#8A1F3C', '#5B1230', .5, .9)}${cau('g-luoi', '#FFA0B4', '#FF7391', '#E84F78')}${cau('g-mo', '#FFC163', '#FF9128', '#E8641A')}${cau('g-gai', '#FFF0A0', '#FFC93A', '#F08C1D')}${cau('g-vien', '#FFFFFF', '#FFF1C4', '#F2C98A', .5, .4, .7)}
<radialGradient id="g-ma"><stop offset="0" stop-color="#FF5E8A" stop-opacity=".6"/><stop offset="1" stop-color="#FF5E8A" stop-opacity="0"/></radialGradient><linearGradient id="g-may" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stop-color="#fff"/><stop offset="1" stop-color="#D5E6FA"/></linearGradient></defs></svg>`);
/* tải trước để kéo thả không bị trống hình */
const taiAnh = ks => ks.forEach(k => { const i = new Image(); i.src = anh(k); }); Object.keys(T).forEach(k => { if (!T[k].ve) { const i = new Image(); i.src = `img/d-${T[k].hd || k}.webp`; } });

window.HINH = { thu, dau, vat, can, may, cay, doi, st, el, p, taiAnh, MIENG, THU: Object.keys(T), VAT };
})();
