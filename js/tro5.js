/* Năm trò tư duy: quy luật, đếm táo, tìm hình khác, to nhỏ, ghép tranh */
(() => {
const { M, Vat, keo, cham, goiy, phao, khen, cach, wait, tron, ri, rnd, hang, san } = K, { thu, dau, vat, cay, st, p, el } = HINH, T = TRO, { nen, dat, DOI } = T;
const MAU = { do: '#EF4B45', vang: '#FFC83D', xanh: '#3F8FD9', la: '#4FAE5B', hong: '#FF7FA8', tim: '#9464D6' };
const ve = k => HINH.THU.includes(k) ? dau(k) : k.includes(':') ? vat(k.split(':')[0], MAU[k.split(':')[1]]) : vat(k);
const nenT = (a, b, h) => { san.style.background = `linear-gradient(160deg,${a},${b})`; nen(`<div style="inset:0"><svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">${h}</svg></div>`); };
const tronMo = (m, ds) => ds.map(a => `<circle cx="${a[0]}" cy="${a[1]}" r="${a[2]}" fill="${m}" opacity="${a[3] || .16}"/>`).join('');
const the = (h, w, le = 14) => `<div class="kinh the-hinh" style="border-radius:${w * .24}px"></div><div style="position:absolute;inset:${le}%">${h}</div>`;

/* ===== QUY LUẬT: con sâu mang hình lặp lại, bé tìm hình tiếp theo ===== */
const SAU = `<svg viewBox="0 0 120 120">${p('M44 24Q36 4 24 6M72 22Q80 2 92 6', 'none', 'stroke="#2F7A3A" stroke-width="6" stroke-linecap="round"')}${el(23, 6, 7, 7, '#EF5A47')}${el(93, 6, 7, 7, '#EF5A47')}${el(60, 66, 52, 50, '#7CC95E')}${p('M112 66C112 94 90 116 60 116C34 116 12 98 8 74C40 102 86 100 111 58Z', '#40204a', 'opacity=".12"')}${st('M60 24A44 42 0 1 1 59.9 24', '#2F7A3A', .4)}<g class="thu cuoi0"><g class="ey">${el(44, 62, 8, 10, '#3A2A3F')}${el(78, 62, 8, 10, '#3A2A3F')}${el(47, 58, 3, 3.5, '#fff')}${el(81, 58, 3, 3.5, '#fff')}</g></g>${el(32, 80, 9, 6, '#FF8FA3', 'opacity=".7"')}${el(90, 80, 9, 6, '#FF8FA3', 'opacity=".7"')}<path d="M50 80Q61 92 72 80" fill="none" stroke="#3A2A3F" stroke-width="4.5" stroke-linecap="round"/></svg>`;
T.quy = async c => {
  const s = c.st, u = M.u; if (!s.v) {
    const b1 = tron(Object.keys(MAU)), b2 = tron(['dau', 'chuoi', 'tao', 'bap', 'carot', 'dua']), b3 = tron(['sao', 'tim', 'hoa', 'oto', 'vit', 'nam']), b4 = tron(['be', 'gau', 'tho', 'ech', 'heo', 'ga']);
    const mk = (m, b) => ({ d: [...m].map(x => b['ABC'.indexOf(x)]), lc: tron([b[0], b[1], b[2]]) });
    s.v = [mk('ABABAB', b1.map(m => 'bong:' + m)), mk('ABABAB', b2), mk('AABAAB', b3), mk('ABCABC', b4)]; s.i = 0; }
  nenT('#7BD3C0', '#3F9FC8', tronMo('#fff', [[120, 90, 110], [880, 140, 150], [500, 560, 230], [260, 420, 60], [760, 470, 70]]));
  if (c.dau) { AM.noi('i_quy'); c.dau = false; }
  for (; s.i < s.v.length; s.i++) {
    const { d, lc } = s.v[s.i], n = 6, w = Math.min(M.W / (M.L ? 6.7 : 4.95), 34 * u), b = w * (M.L ? .86 : .6), le = M.L ? .09 : .36, y0 = M.H * .36, x0 = M.W / 2 - (n + .9) * b / 2;
    const mauT = ['#A6DE7E', '#8FD36C'], dot = d.map((k, i) => { const v = new Vat(`<svg viewBox="0 0 100 100" style="position:absolute;inset:0">${el(50, 52, 49, 47, mauT[i % 2])}${p('M99 52C99 80 78 99 50 99C26 99 6 84 2 62C34 90 80 84 98 46Z', '#40204a', 'opacity=".1"')}${el(50, 50, 38, 37, '#fff', 'opacity=".9"')}${st('M50 17A33 32 0 1 1 49.9 17', '#5DB65A', .6)}</svg><div class="oo" style="position:absolute;inset:22%"></div>`, x0 + b * (i + .55), y0 + (i % 2 ? 1 : -1) * w * le, w); v.e.style.zIndex = 4 + i; v.dat({ s: 0 }).toi({ s: 1 }, 300, 'nay', i * 130).then(() => i < n - 1 && AM.go(72 + [0, 4, 7][[...new Set(d)].indexOf(k)], 0, .35)); v.i.querySelector('.oo').innerHTML = i < n - 1 ? ve(k) : ''; return v; });
    const cuoi = dot[n - 1]; cuoi.i.querySelector('.oo').innerHTML = `<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="none" stroke="#F0932B" stroke-width="5" stroke-dasharray="7 9" stroke-linecap="round"/><path d="M22 24Q22 15 30 15Q39 15 39 23Q39 29 30 33V37" fill="none" stroke="#F0932B" stroke-width="5.5" stroke-linecap="round"/><circle cx="30" cy="45" r="3.6" fill="#F0932B"/></svg>`; cuoi.i.classList.add('sang');
    const dd = new Vat(SAU, Math.min(M.W - w * .54, x0 + b * (n + .55)), y0 - w * (le + .06) - (M.L ? 0 : w * .1), w * 1.1); dd.e.style.zIndex = 12; dd.dat({ s: 0 }).toi({ s: 1 }, 400, 'nay', 800);
    const z = Math.min(30 * u, M.W / 3 * .8), X = hang(3, M.W / 2 - z * 1.95, M.W / 2 + z * 1.95), yy = M.H * .77;
    const tat = [cuoi, ...dot.slice(0, 5), dd];
    await new Promise(r => {
      const vs = lc.map((k, i) => { const h = { x: X[i], y: yy }, v = new Vat(the(ve(k), z, 17), h.x, h.y, z); v.e.style.zIndex = 20; v.dat({ s: 0 }).toi({ s: 1 }, 350, 'nay', 900 + i * 90);
        keo(v, { bat: () => { v.ch = { x: v.x, y: v.y }; }, tha: async () => {
          /* chạm nhẹ cũng được tính là chọn */
          if (cach(v, cuoi) > w * 1.1 && cach(v, v.ch) > 5 * u) return v.toi(h, 380);
          if (k !== d[5]) { AM.fx('sai'); AM.noi('no' + (1 + ri(2))); v.dien('lac', 500); await v.toi({ ...h }, 420); dot.slice(0, 5).forEach((q, j) => setTimeout(() => c.ok() && q.dien('nay'), 200 * j)); return; }
          vs.forEach(q => q.khoa = true); goiy(null); await v.toi({ x: cuoi.x, y: cuoi.y, s: .55 }, 260); if (!c.ok()) return; v.xoa(); cuoi.i.classList.remove('sang'); cuoi.i.querySelector('.oo').innerHTML = ve(k); AM.fx('dung'); phao(cuoi.x, cuoi.y, 22, 34); khen();
          /* sâu bò đi, từng đốt nhún theo nhịp */
          [...dot, dd].forEach((q, j) => setTimeout(() => c.ok() && (q.dien('nay'), AM.go(72 + [0, 2, 4, 7, 9, 12, 14][j], 0, .4)), 500 + j * 170)); await wait(2300); if (!c.ok()) return; vs.forEach(q => q.toi({ s: 0 }, 250).then(() => q.xoa())); [...dot, dd].forEach(q => q.toi({ x: q.x + M.W * 1.2 }, 900, 'vao').then(() => q.xoa())); await wait(950); r();
        } }); return v; });
      goiy(() => { const v = vs[lc.indexOf(d[5])]; return v.khoa ? null : [v, cuoi]; });
    });
    if (!c.ok()) return; tat.forEach(q => q.xoa());
  }
  c.xong();
};

/* ===== ĐẾM TÁO ===== */
T.dem = async c => {
  const s = c.st, u = M.u; if (!s.v) { s.v = [2, 3, 4, 5]; s.ds = ['be', ...tron(HINH.THU.filter(k => k !== 'be')).slice(0, 3)]; s.i = 0; }
  san.style.background = 'linear-gradient(#8FD8F2,#F6F6CF 78%)'; const dy = M.H * .9;
  nen(T.may(2) + DOI(M.H * .72));
  /* cây táo */
  const cw = M.L ? Math.min(86 * u, M.W * .5) : 92 * u, cx = M.L ? M.W * .34 : M.W * .5, cy = M.L ? M.H * .46 : M.H * .33, ch = cw * 1.04;
  nen(dat(cx, cy + (M.L ? 0 : 0), cw, ch, `<svg viewBox="0 0 200 208">${p('M84 120H116Q114 176 128 206H72Q86 176 84 120Z', '#A86E42')}${p('M104 120H116Q114 176 128 206H108Q102 160 104 120Z', '#40204a', 'opacity=".13"')}${el(100, 78, 96, 70, '#4FA564')}${el(48, 92, 44, 38, '#4FA564')}${el(152, 92, 44, 38, '#4FA564')}${el(100, 62, 78, 52, '#69BC72')}${st('M100 14C150 14 190 44 188 82C186 118 150 134 100 142C50 134 14 118 12 82C10 44 50 14 100 14Z', '#E4FFD4', .6, 3)}</svg>`));
  const cho = [[-.3, -.2], [.02, -.3], [.31, -.18], [-.36, .0], [-.12, -.06], [.16, -.04], [.38, .03]].map(a => ({ x: cx + a[0] * cw, y: cy + a[1] * ch }));
  const gx = M.L ? M.W * .73 : M.W * .5, gw = (M.L ? 50 : 52) * u, gy = dy - gw * .3, ft = 15 * u;
  if (c.dau) c.dau = false;
  for (; s.i < s.v.length; s.i++) {
    const n = s.v[s.i], k = s.ds[s.i], a = new Vat(thu(k), gx, gy - gw * .42, gw * .92, gw * 1.1); a.e.style.zIndex = 5; a.dat({ s: 0 }).toi({ s: 1 }, 450, 'nay');
    const gio = new Vat(`<svg viewBox="0 0 200 110">${p('M10 22H190L172 96Q169 108 156 108H44Q31 108 28 96Z', '#D9963F')}${p('M22 74H178L172 96Q169 108 156 108H44Q31 108 28 96Z', '#40204a', 'opacity=".14"')}${[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5].map(i => p(`M${28 + i * 25 + (r % 2) * 10} ${42 + r * 20}h15v9h-15Z`, '#F2C078')).join('')).join('')}${p('M4 14Q4 4 14 4H186Q196 4 196 14V22Q196 32 186 32H14Q4 32 4 22Z', '#B87526')}${st('M16 18H184', '#FFE7BD', .85, 3)}</svg>`, gx, gy, gw, gw * .55); gio.e.style.zIndex = 12; gio.dat({ s: 0 }).toi({ s: 1 }, 450, 'nay', 100);
    /* bảng số: chữ số và chấm tròn */
    const bw = (M.L ? 27 : 26) * u, b = new Vat('', M.L ? gx + gw * .88 : M.W - bw * .62, M.L ? M.H * .21 : gy - gw * .75, bw, bw * 1.25), bv = m => b.i.innerHTML = `<div class="kinh" style="position:absolute;inset:0;border-radius:${bw * .24}px"></div><div class="so" style="font-size:${bw * .74}px;height:72%">${n}</div><div class="dots">${Array.from({ length: n }, (_, i) => `<i class="${i < m ? 'co' : ''}"></i>`).join('')}</div>`; bv(0); b.e.style.zIndex = 14; if (b.x + bw / 2 > M.W - 2 * u) b.dat({ x: M.W - bw / 2 - 2 * u }); b.dat({ s: 0 }).toi({ s: 1 }, 400, 'nay', 200);
    let dem = 0, ban = false; const con = [], tao = tron(cho.map((_, i) => i)).map(i => { const h = cho[i], v = new Vat(vat('tao'), h.x, h.y, ft); v.e.style.zIndex = 16; v.dat({ s: 0 }).toi({ s: 1 }, 300, 'nay', i * 60); return v; });
    AM.noi('d' + n);
    await new Promise(r => {
      const diem = { x: gx, y: gy - gw * .22 };
      tao.forEach(v => { const h = { x: v.x, y: v.y }; keo(v, { tha: async () => {
        const nhe = cach(v, h) < 5 * u; if (dem >= n || (!nhe && cach(v, gio) > gw * .75)) return v.toi(h, 350);
        v.khoa = true; const j = dem++; if (nhe) await v.toi({ x: (v.x + diem.x) / 2, y: Math.min(v.y, diem.y) - 14 * u }, 260); await v.toi({ x: gx + (j - (n - 1) / 2) * gw * .15, y: diem.y - (j % 2) * 2.5 * u, s: .92 }, 240, 'vao'); if (!c.ok()) return; v.e.style.zIndex = 8; con.push(v); bv(j + 1); b.dien('nay'); gio.dien('nay'); AM.go(72 + [0, 2, 4, 5, 7][j], 0, .6); phao(v.x, v.y, 8, 13); AM.noi('s' + (j + 1));
        if (j + 1 === n) { goiy(null); tao.forEach(q => q.khoa = true); await wait(1250); if (!c.ok()) return; AM.fx('dung'); a.mat('cuoi').dien('mua', 0); phao(gx, gy - gw * .4, 40, 50); await AM.noi('du'); await wait(900); r(); }
      } }); });
      goiy(() => { const v = tao.find(q => !q.khoa); return dem < n && v && [v, diem]; });
    });
    if (!c.ok()) return; [a, gio, b, ...tao].forEach(q => q.toi({ s: 0 }, 280).then(() => q.xoa())); await wait(400); if (!c.ok()) return;
  }
  c.xong();
};

/* ===== TÌM HÌNH KHÁC ===== */
T.khac = async c => {
  const s = c.st, u = M.u; if (!s.v) {
    const t = tron(HINH.THU), m = tron(Object.keys(MAU)), v = tron(['oto', 'hoa', 'sao', 'nam', 'non', 'qua']), f = tron(['tao', 'chuoi', 'dau', 'bap', 'carot', 'ca']);
    /* mỗi lượt: [hình chung, hình khác, kiểu khác]; khó dần: khác loại, khác màu, khác cỡ, khác chiều, khác nét mặt */
    s.v = [[t[0], t[1]], [v[0] + ':' + m[0], v[0] + ':' + m[1]], [f[0], f[0], 'nho'], [['ca', 'oto', 'vit'][ri(3)], 0, 'nguoc'], [tron(['gau', 'meo', 'tho', 'cho', 'sutu'])[0], 0, 'cuoi']].map(([a, b, k]) => ({ a, b: b || a, k, o: ri(4) })); s.i = 0; }
  nenT('#FFB56B', '#F0718A', tronMo('#fff', [[90, 520, 170], [930, 80, 190], [520, 60, 70], [700, 540, 90], [240, 130, 50]]));
  if (c.dau) { AM.noi('i_khac'); c.dau = false; }
  for (; s.i < s.v.length; s.i++) {
    const { a, b, k, o } = s.v[s.i], cot = M.L && M.W / M.H > 1.6 ? 4 : 2, hg = 4 / cot, z = Math.min(M.W * .9 / cot * .9, M.H * .8 / hg * .9, 56 * u), X = hang(cot, M.W / 2 - z * 1.09 * cot / 2, M.W / 2 + z * 1.09 * cot / 2), Y = hang(hg, M.H * .53 - z * 1.09 * hg / 2, M.H * .53 + z * 1.09 * hg / 2);
    await new Promise(r => {
      const vs = [0, 1, 2, 3].map(i => { const kh = i === o, v = new Vat(the(`<div style="width:100%;height:100%;${kh && k === 'nho' ? 'transform:scale(.52)' : kh && k === 'nguoc' ? 'transform:scaleX(-1)' : ''}">${kh && k === 'cuoi' ? dau(a, 'cuoi') : ve(kh ? b : a)}</div>`, z, 9), X[i % cot], Y[Math.floor(i / cot)], z); v.dat({ s: 0 }).toi({ s: 1 }, 380, 'nay', i * 90); v.i.style.transformOrigin = '50% 50%';
        cham(v, async () => {
          if (!kh) { v.dien('lac', 500); AM.fx('sai'); AM.noi('no' + (1 + ri(2))); return; }
          vs.forEach(q => q.khoa = true); goiy(null); AM.fx('dung'); v.e.style.zIndex = 9; phao(v.x, v.y, 34, 48); AM.noi('khac'); v.toi({ s: 1.14 }, 300, 'nay'); v.dien('nay'); vs.filter(q => q !== v).forEach(q => { q.toi({ s: .82 }, 300); q.e.style.opacity = .55; }); await wait(2300); r();
        }); return v; }); s.vs = vs; goiy(() => [vs[o]]);
    });
    if (!c.ok()) return; s.vs.forEach((v, i) => v.toi({ s: 0 }, 250, 'vao', i * 40).then(() => v.xoa())); await wait(480); if (!c.ok()) return;
  }
  c.xong();
};

/* ===== TO VÀ NHỎ ===== */
T.to = async c => {
  const s = c.st, u = M.u; if (!s.v) { const t = ['be', ...tron(['gau', 'meo', 'heo', 'cho', 'khi', 'truc', 'cuu', 'ga'])], m = tron(['vm', 'tn', 'cn']); s.v = [0, 1, 2].map(i => ({ k: t[i], m: m[i], o: tron(i ? [1, .74, .52] : [1, .56]) })); s.v.forEach(q => { do q.h = tron(q.o); while (q.h.every((x, i) => x === q.o[i])); }); s.i = 0; }
  const sy = M.H * (M.L ? .72 : .58); nenT('#A9C7FF', '#8C7BE6', tronMo('#fff', [[140, 110, 90], [860, 90, 130], [480, 40, 50]]));
  nen(`<div style="left:0;right:0;top:${sy}px;bottom:0;background:linear-gradient(#6D5BD0,#4F3FA8)"></div><div style="left:0;right:0;top:${sy}px;height:${2.4 * u}px;background:#E4DDFF"></div>`);
  if (c.dau) { AM.noi('i_to'); c.dau = false; }
  for (; s.i < s.v.length; s.i++) {
    const { k, m, o, h } = s.v[s.i], n = o.length, [l, hm] = T.DOM[m], N = T.NEO[l], tl = T.TLD[l];
    const H = Math.min((sy - 5 * u) * .95, M.W * .92 / o.reduce((a, b) => a + b, 0) / .8), tong = o.reduce((a, b) => a + b, 0) * H * .8; let x = (M.W - tong) / 2;
    const as = o.map((q, i) => { const ah = H * q, w = ah * .833, a = new Vat(thu(k, { tran: 1 }), x + H * q * .4, sy + 1.5 * u - ah * .465, w, ah); x += H * q * .8; a.q = q; a.nx = a.x - w / 2 + (N[0] + 20) / 240 * w; a.ny = a.y - ah / 2 + (N[1] - (k === 'be' ? 8 : 0) + 44) / 288 * ah; a.mw = N[2] / 240 * w; a.e.style.zIndex = 4; a.dat({ s: 0 }).toi({ s: 1 }, 420, 'nay', i * 110); return a; });
    const F = Math.min(1, M.W * .92 / (as.reduce((t, a) => t + a.mw, 0) * 1.25), (M.H - sy - 8 * u) / (Math.max(...as.map(a => a.mw)) * tl)); let hx = (M.W - h.reduce((t, q) => t + as.find(a => a.q === q).mw * F * 1.25, 0)) / 2;
    let con = n; await new Promise(r => {
      const vs = h.map((q, i) => { const a = as.find(a => a.q === q), w = a.mw * F, v = new Vat(hm, hx + w * .625, sy + (M.H - sy) * .55, w, w * tl); hx += w * 1.25; const g = { x: v.x, y: v.y, s: 1 }; v.q = q; v.e.style.zIndex = 12; v.dat({ s: 0 }).toi({ s: 1 }, 380, 'nay', 350 + i * 90);
        keo(v, { tha: async () => {
          const b = as.filter(z => !z.co).sort((A, B) => Math.hypot(A.nx - v.x, A.ny - v.y) - Math.hypot(B.nx - v.x, B.ny - v.y))[0], gn = b && Math.hypot(b.nx - v.x, (b.ny - v.y) * .6) < Math.max(b.w * .6, 15 * u);
          if (!gn) return v.toi(g, 380);
          if (b.q !== q) { AM.fx('sai'); AM.noi('no' + (1 + ri(2))); b.dien('lac', 500); return v.toi(g, 450); }
          v.khoa = b.co = true; v.e.style.zIndex = 6; await v.toi({ x: b.nx, y: b.ny, s: 1 / F }, 220); if (!c.ok()) return; b.mat('cuoi').dien('nay'); v.dien('nay'); AM.fx('dung'); phao(v.x, v.y, 16, 24);
          if (!--con) { goiy(null); await wait(800); if (!c.ok()) return; phao(M.W / 2, sy * .5, 44, 66); AM.noi('to'); vs.forEach(z => z.xoa()); as.forEach(z => { const d = document.createElement('div'); d.style.cssText = `position:absolute;left:${(N[0] + 20 - N[2] / 2) / 2.4}%;top:${(N[1] - (k === 'be' ? 8 : 0) + 44 - N[2] * tl / 2) / 2.88}%;width:${N[2] / 2.4}%`; d.innerHTML = hm; z.i.append(d); z.dien('mua', 0); }); await wait(2500); r(); } else khen();
        } }); return v; });
      goiy(() => { const v = vs.find(q => !q.khoa), a = v && as.find(z => z.q === v.q); return v && [v, { x: a.nx, y: a.ny }]; });
    });
    if (!c.ok()) return; as.forEach(a => a.toi({ s: 0 }, 260).then(() => a.xoa())); await wait(420); if (!c.ok()) return;
  }
  c.xong();
};

/* ===== GHÉP TRANH: mảnh có tai như bộ xếp hình thật ===== */
const lung = h => h.replace('<svg ', '<svg x="0" y="0" ');
const dat2 = (h, x, y, w, hh) => h.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${hh}" `);
const CANH = {
  vuon: `<rect width="300" height="300" fill="#9BE0F2"/>${el(236, 58, 32, 32, '#FFD65C')}${dat2(HINH.may('#fff'), 20, 24, 110, 55)}${el(70, 330, 190, 130, '#A9DB8B')}${el(260, 340, 180, 130, '#79C27A')}`,
  bien: `<rect width="300" height="300" fill="#7CCBF0"/>${el(60, 56, 28, 28, '#FFD65C')}${dat2(HINH.may('#fff'), 150, 26, 120, 60)}${p('M0 190Q25 176 50 190T100 190T150 190T200 190T250 190T300 190V300H0Z', '#3F9FD9')}${p('M0 232Q25 218 50 232T100 232T150 232T200 232T250 232T300 232V300H0Z', '#2F86C4')}`
};
const TRANH = () => {
  const [a, b] = tron(HINH.THU.filter(k => k !== 'be')), ds = [];
  ds.push(window.BE && BE.x ? `<image href="${BE.x}" width="300" height="300" preserveAspectRatio="xMidYMid slice"/>` : CANH.vuon + dat2(thu('be'), 60, 62, 192, 230));
  ds.push(CANH.bien + dat2(vat('thuyen', '#EF5A47'), 62, 92, 178, 178) + dat2(dau(b), 40, 98, 96, 82) + dat2(vat('ca'), 206, 226, 74, 74));
  ds.push(CANH.vuon + dat2(thu('be'), 8, 84, 164, 197) + dat2(thu(a), 134, 90, 160, 192) + dat2(vat('hoa'), 118, 232, 58, 58) + dat2(vat('buom'), 126, 22, 60, 60)); return ds;
};
let soG = 0;
T.xep = async c => {
  const s = c.st, u = M.u; if (!s.v) { s.v = TRANH(); s.g = [[2, 2], [2, 2], [3, 2]]; s.i = 0; s.co = {}; }
  nenT('#5FB8E8', '#6A6FD8', tronMo('#fff', [[90, 110, 140], [930, 520, 200], [820, 70, 60], [180, 540, 80]]));
  if (c.dau) { AM.noi('i_xep'); c.dau = false; }
  for (; s.i < s.v.length; s.i++) {
    const [cot, hg] = s.g[s.i], n = cot * hg, S = M.L ? Math.min(M.H * .86, M.W * .5) : Math.min(M.W * .84, M.H * .46), fx = M.L ? M.W * .5 - S * .02 : M.W / 2, fy = M.L ? M.H / 2 : 22 * u + S / 2, cx = M.L ? M.W * .4 : fx, w = S / cot, h = S / hg, L0 = cx - S / 2, T0 = fy - S / 2;
    const khung = new Vat(`<div class="kinh" style="position:absolute;inset:-${2.6 * u}px;border-radius:${5 * u}px"></div><svg viewBox="0 0 300 300" style="position:absolute;inset:0;opacity:.26;overflow:hidden;border-radius:${2 * u}px">${s.v[s.i]}</svg><svg viewBox="0 0 300 300" style="position:absolute;inset:0">${st(Array.from({ length: cot - 1 }, (_, i) => `M${300 / cot * (i + 1)} 0V300`).join('') + Array.from({ length: hg - 1 }, (_, i) => `M0 ${300 / hg * (i + 1)}H300`).join(''), '#fff', .95, 3)}</svg>`, cx, fy, S); khung.e.style.zIndex = 2; khung.dat({ s: 0 }).toi({ s: 1 }, 400, 'ra');
    /* tai và khuyết của mảnh, 1 là lồi */
    const W = 300 / cot, H = 300 / hg, t = Math.min(W, H) * .2, ng = [], doc = []; for (let i = 0; i < n; i++) { ng.push((i * 7 + s.i) % 2 ? 1 : -1); doc.push((i * 5 + s.i) % 3 ? 1 : -1); }
    const canh = (x1, y1, x2, y2, k) => { if (!k) return `L${x2} ${y2}`; const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy), ex = dx / l, ey = dy / l, nx = ey * k, ny = -ex * k, P = (a, b) => `${(x1 + ex * a + nx * b).toFixed(1)} ${(y1 + ey * a + ny * b).toFixed(1)}`, m = l / 2; return `L${P(m - t * .5, 0)}C${P(m - t * .3, t * .5)} ${P(m - t * .95, t * .45)} ${P(m - t * .75, t * .95)}C${P(m - t * .55, t * 1.4)} ${P(m + t * .55, t * 1.4)} ${P(m + t * .75, t * .95)}C${P(m + t * .95, t * .45)} ${P(m + t * .3, t * .5)} ${P(m + t * .5, 0)}L${x2} ${y2}`; };
    const manh = i => { const q = i % cot, g = Math.floor(i / cot), x = q * W, y = g * H, id = 'mg' + ++soG, d = `M${x} ${y}` + canh(x, y, x + W, y, g ? -doc[i - cot] : 0) + canh(x + W, y, x + W, y + H, q < cot - 1 ? ng[i] : 0) + canh(x + W, y + H, x, y + H, g < hg - 1 ? doc[i] : 0) + canh(x, y + H, x, y, q ? -ng[i - 1] : 0) + 'Z'; return `<svg viewBox="${x} ${y} ${W} ${H}" preserveAspectRatio="none"><clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#40204a" opacity=".22" transform="translate(0 ${t * .16})"/><g clip-path="url(#${id})">${s.v[s.i]}</g><path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></svg>`; };
    /* khay chờ */
    const kx = M.L ? cx + S / 2 + 5 * u : 0, kc = M.L ? 2 : 3, kh = Math.ceil(n / kc), o = i => M.L ? { x: kx + (M.W - kx) * ((i % 2) + .5) / 2, y: M.H * (Math.floor(i / 2) + .5) / kh } : { x: M.W * ((i % kc) + .5) / kc, y: T0 + S + 5 * u + (M.H - T0 - S - 5 * u) * (Math.floor(i / kc) + .5) / kh };
    const f = Math.min(1, (M.L ? (M.W - kx) / 2 : M.W / kc) / w * .68, (M.L ? M.H / kh : (M.H - T0 - S - 5 * u) / kh) / h * .7);
    let con = n; await new Promise(r => {
      const vs = tron(Array.from({ length: n }, (_, i) => i)).map((i, j) => { const q = { x: L0 + w * (i % cot + .5), y: T0 + h * (Math.floor(i / cot) + .5) }, g = o(j), v = new Vat(manh(i), g.x, g.y, w, h); v.d = q; v.e.style.zIndex = 10; v.dat({ s: 0 }).toi({ s: f }, 380, 'nay', 300 + j * 80);
        keo(v, { bat: () => { v.s = 1.04; v.ve(); }, tha: async () => { if (cach(v, q) > Math.min(w, h) * .55) { AM.fx('vut'); return v.toi({ ...g, s: f }, 380); }
          v.khoa = true; v.s0 = 1; await v.toi({ ...q, s: 1 }, 170); if (!c.ok()) return; v.e.style.zIndex = 4; AM.fx('dung'); phao(q.x, q.y, 12, 20); if (!--con) { goiy(null); await wait(450); if (!c.ok()) return; khung.i.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 300 300" style="position:absolute;inset:0;overflow:hidden;border-radius:${2 * u}px">${s.v[s.i]}</svg>`); vs.forEach(z => z.xoa()); AM.fx('xong'); khung.dien('nay'); khung.toi({ x: M.W / 2, y: M.L ? M.H / 2 : M.H * .45, s: M.L ? 1 : 1.04 }, 500); phao(M.W / 2, M.H / 2, 56, 75); await AM.noi('xep'); await wait(1700); r(); } } }); return v; });
      goiy(() => { const v = vs.find(z => !z.khoa); return v && [v, v.d]; });
    });
    if (!c.ok()) return; await khung.toi({ s: 0 }, 300, 'vao'); khung.xoa(); if (!c.ok()) return;
  }
  c.xong();
};
T.SAU = SAU;
})();
