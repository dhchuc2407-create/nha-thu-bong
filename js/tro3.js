/* Bốn trò thêm ở bản 1.1: lật hình, hứng quả, làm kem, mặc đồ */
(() => {
const { M, Vat, keo, cham, goiy, phao, khen, cach, wait, tron, ri, rnd, hang, san } = K, { thu, dau, vat, cay, st, p, el } = HINH, T = TRO, { nen, dat, DOI } = T;

/* ===== 9. LẬT HÌNH ===== */
const LUNG = HINH.do3('lung', 100, 100);
const MAT = (k, i) => `<svg viewBox="0 0 100 100" style="position:absolute;inset:0"><rect x="2" y="5" width="96" height="94" rx="17" fill="#40204a" opacity=".18"/><rect x="2" y="1" width="96" height="94" rx="17" fill="#fff"/><rect x="9" y="8" width="82" height="80" rx="11" fill="${['#FFE3A6', '#CDEFF5', '#FFD3DE', '#D9F2C8'][i % 4]}"/></svg><div style="position:absolute;inset:14% 13% 18%">${HINH.THU.includes(k) ? dau(k) : vat(k)}</div>`;
T.lat = async c => {
  const s = c.st, u = M.u; if (!s.v) { const a = tron(HINH.THU); s.v = [a.slice(0, 2), a.slice(2, 5), s.vat = T.moi('lat', ['khunglong', 'caheo', 'cavoi', 'kylan', 'rua', 'cu', 'tenlua', 'gaubong', 'kemly', 'huou', 'canhcut', 'vit', 'oto', 'thuyen', 'cahe', 'voi', 'buom1', 'buom4', 'buom6'], 3)].map(x => tron([...x, ...x])); s.i = 0; s.xong = {}; }
  T.phong(T.canhMoi(s, 'lat', ['bien', 'dongco', 'keo', 'rung', 'vutru', 'phong', 'ruoc']), 1);
  if (c.dau) { AM.noi('i_lat'); c.dau = false; }
  for (; s.i < s.v.length; s.i++) {
    const ds = s.v[s.i], n = ds.length, cot = M.L ? (n === 4 ? (M.W / M.H > 1.6 ? 4 : 2) : 3) : 2, hg = n / cot, w = Math.min((M.W - 36 * u * (M.L ? 1 : .2)) / cot * .9, (M.H - (M.L ? 6 : 34) * u) / hg * .92, 46 * u), X = hang(cot, M.W / 2 - w * 1.1 * cot / 2, M.W / 2 + w * 1.1 * cot / 2), cy = M.H / 2 + (M.L ? 0 : 6 * u), Y = hang(hg, cy - w * 1.08 * hg / 2, cy + w * 1.08 * hg / 2);
    await new Promise(r => {
      let mo = null, ban = true, con = n / 2; const mau = [...new Set(ds)];
      const vs = ds.map((k, i) => { const v = new Vat('', X[i % cot], Y[Math.floor(i / cot)], w); v.k = k; v.ngua = 1; const m = () => v.i.innerHTML = v.ngua ? MAT(k, mau.indexOf(k)) : LUNG; m(); v.dat({ s: 0 }).toi({ s: 1 }, 350, 'nay', i * 70);
        v.lat = async ng => { v.ngua = ng; v.i.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(.04)' }], { duration: 130, easing: 'ease-in' }); await wait(125); m(); v.i.animate([{ transform: 'scaleX(.04)' }, { transform: 'scaleX(1)' }], { duration: 160, easing: 'ease-out' }); };
        cham(v, async () => {
          if (ban || v.ngua) return; AM.fx('vut');
          if (!mo) { mo = v; v.lat(1); AM.noi(k.replace(/\d$/, '')); return; }
          ban = true; const a = mo; mo = null; await v.lat(1); await wait(250); if (!c.ok()) return;
          if (a.k === k) {
            con--; AM.fx('dung'); [a, v].forEach(q => { q.mat('cuoi').dien('nay'); phao(q.x, q.y, 14, 24); }); if (con) { AM.noi('lat'); await wait(600); ban = false; }
            else { goiy(null); khen(); await wait(700); if (!c.ok()) return; vs.forEach(q => q.dien('mua', 0)); phao(M.W / 2, M.H / 2, 44, 70); await wait(1900); r(); }
          } else { AM.noi(k.replace(/\d$/, '')); await wait(1200); if (!c.ok()) return; await Promise.all([a.lat(0), v.lat(0)]); ban = false; }
        }); return v;
      }); s.vs = vs;
      (async () => { await wait(n === 4 ? 2300 : 2900); if (!c.ok()) return; AM.fx('vut'); await Promise.all(vs.map(v => v.lat(0))); await wait(200); ban = false; })();
      goiy(() => { if (ban) return; const u1 = vs.filter(v => !v.ngua), v = mo ? u1.find(q => q.k === mo.k) : u1[0]; return v && [v]; });
    });
    if (!c.ok()) return; s.vs.forEach((v, i) => v.toi({ s: 0 }, 260, 'vao', i * 30).then(() => v.xoa())); await wait(560); if (!c.ok()) return;
  }
  c.xong();
};

/* ===== 10. HỨNG QUẢ ===== */
const GIO = k => `<div style="position:absolute;left:19%;top:0;width:62%;height:76%">${thu(k)}</div><svg viewBox="0 0 200 110" style="position:absolute;left:0;bottom:0;height:46%;overflow:visible">${HINH.do3a('gio', 200, 110)}</svg>`;
T.hung = async c => {
  const s = c.st, u = M.u, DICH = 12; s.n = s.n || 0; s.k = s.k || T.moi('b_hung', HINH.THU)[0];
  T.phong(T.canhMoi(s, 'hung', ['dongco', 'trangtrai', 'rung', 'baibien', 'khunglong'])); const dy = M.H * .88, ch = Math.min(M.H * .3, 36 * u), lw = ch * 1.7, nl = Math.ceil(M.W / lw / .62) + 1;
  nen(Array.from({ length: nl }, (_, i) => dat(i * lw * .62, ch * (i % 2 ? .3 : .42), lw, lw * .65, HINH.do3('bui', 200, 130), 'transform:rotate(180deg)')).join(''));
  const gw = 42 * u, g = new Vat(GIO(s.k), M.W / 2, dy - gw * .36, gw, gw * .98); g.e.style.zIndex = 20;
  const thanh = new Vat('', M.W / 2, 7 * u, 44 * u, 6 * u); thanh.e.style.zIndex = 40; const ve = () => thanh.i.innerHTML = T.THANH(s.n / DICH); ve();
  const QU = tron(['tao', 'chuoi', 'dau', 'dua', 'cam', 'chanh', 'nho', 'xoai', 'cherry', 'dao', 'le', 'kiwi', 'thom', 'duadua', 'bo', 'vietquat', 'carot', 'cachua']).slice(0, 7), fs = new Set(); let id = null, het = false;
  /* kéo ở bất cứ đâu trên màn hình, giỏ chạy theo ngón tay */
  const lop = document.createElement('div'); lop.style.cssText = 'position:absolute;inset:0;z-index:30;touch-action:none;cursor:grab'; san.append(lop); let dx = M.W / 2;
  const theo = ev => { dx = Math.min(M.W - gw * .4, Math.max(gw * .4, ev.clientX)); goiy(); };
  lop.addEventListener('pointerdown', ev => { ev.preventDefault(); if (id !== null) return; id = ev.pointerId; try { lop.setPointerCapture(id); } catch (_) {} theo(ev); }); lop.addEventListener('pointermove', ev => { if (ev.pointerId === id) theo(ev); });
  const len = ev => { if (ev.pointerId === id) id = null; }; lop.addEventListener('pointerup', len); lop.addEventListener('pointercancel', len);
  if (c.dau) { AM.noi('i_hung'); c.dau = false; }
  goiy(() => { const f = [...fs].sort((a, b) => b.y - a.y)[0]; return f && [{ x: g.x, y: g.y }, { x: f.x, y: g.y }]; });
  let t0 = performance.now(), nx = 1.2;
  (function v(t) {
    if (!c.ok()) return; const d = Math.min(.05, Math.max(0, (t - t0) / 1000)); t0 = t; nx -= d;
    if (nx < 0 && fs.size < 3 && !het) { nx = 1.5; const w = 17 * u, f = new Vat(vat(QU[ri(6)]), rnd(w, M.W - w), ch * .72, w); f.vy = 0; f.cho = .8; f.e.style.zIndex = 15; f.dat({ s: 0 }).toi({ s: 1 }, 400, 'nay'); fs.add(f); }
    const x0 = g.x; g.x += (dx - g.x) * Math.min(1, d * 14); g.r = Math.max(-9, Math.min(9, (g.x - x0) * .5)); g.ve(); const mep = g.y + gw * .05;
    for (const f of fs) {
      if (f.cho > 0) { f.cho -= d; f.r = Math.sin(f.cho * 26) * 9; f.ve(); continue; }
      f.vy = Math.min(f.vy + 42 * u * d, 34 * u); const y0 = f.y; f.y += f.vy * d; f.r += 40 * d; f.ve();
      if (y0 < mep && f.y >= mep && Math.abs(f.x - g.x) < gw * .56) { fs.delete(f); s.n++; ve(); thanh.dien('nay'); AM.fx('dung'); g.dien('nay').mat('cuoi'); clearTimeout(g.q); g.q = setTimeout(() => g.mat(''), 600); phao(f.x, mep, 10, 16); f.toi({ x: g.x, y: mep + gw * .2, s: .5 }, 200).then(() => f.xoa()); if (s.n % 5 === 0 && s.n < DICH) khen(); if (s.n >= DICH && !het) { het = true; goiy(null); (async () => { await wait(400); if (!c.ok()) return; AM.fx('xong'); g.mat('cuoi'); clearTimeout(g.q); g.dien('mua', 0); phao(M.W / 2, M.H / 2, 60, 75); await khen(); await wait(900); c.xong(); })(); } }
      else if (f.y > dy + 2 * u) { fs.delete(f); AM.fx('boing'); f.toi({ y: dy - 9 * u, x: f.x + rnd(-6, 6) * u }, 200).then(() => f.toi({ y: dy + 2 * u, s: 0 }, 300, 'vao')).then(() => f.xoa()); }
    }
    requestAnimationFrame(v);
  })(t0);
};
/* ===== 11. LÀM KEM ===== */
const VI = ['#FF9DBB', '#FFF0C9', '#9A6238', '#9ADFB4', '#FFB04A', '#B79CFF'];
const VIEN = m => HINH.do3('vien' + VI.indexOf(m), 120, 100);
const OC = HINH.do3('ocque', 120, 150);
const HOP = m => `<svg viewBox="0 0 120 120" style="overflow:visible"><g transform="translate(12 -2) scale(.8)">${HINH.do3a('vien' + VI.indexOf(m), 120, 100)}</g>${HINH.do3a('coc', 120, 120)}</svg>`;
T.kem = async c => {
  const s = c.st, u = M.u; if (!s.ds) { s.ds = T.moi('b_kem', HINH.THU, 2); s.i = 0; }
  T.phong(T.canhMoi(s, 'kem', ['keo', 'baibien', 'dongco', 'thanhpho'])); const by = M.H * (M.L ? .7 : .66);
  nen(`<div style="left:0;right:0;top:0;height:${12 * u}px"><svg viewBox="0 0 1000 100" preserveAspectRatio="none"><defs><linearGradient id="ms1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#DDE6F0"/></linearGradient><linearGradient id="ms2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF9DBE"/><stop offset="1" stop-color="#EE5E92"/></linearGradient></defs>${Array.from({ length: 12 }, (_, i) => p(`M${i * 84} 0H${i * 84 + 84}V60Q${i * 84 + 84} 98 ${i * 84 + 42} 98Q${i * 84} 98 ${i * 84} 60Z`, i % 2 ? 'url(#ms1)' : 'url(#ms2)')).join('')}</svg></div>
<div style="left:0;right:0;top:${by}px;bottom:0;background:linear-gradient(#5FD0C2,#2E9C92)"></div><div style="left:-1%;right:-1%;top:${by - .6 * u}px;height:${3.6 * u}px;border-radius:99px;background:linear-gradient(#fff,#F3DFC4);box-shadow:0 ${u}px ${2 * u}px rgba(10,70,70,.35)"></div>`);
  for (; s.i < s.ds.length; s.i++) {
    const kw = M.L ? 21 * u : 32 * u, kh = kw * 3.05, kx = M.W / 2, ky = by + (M.L ? 4 : 6) * u - kh / 2, kem = new Vat('<div style="position:relative;width:100%;height:100%"></div>', kx, ky, kw, kh), kg = kem.i.firstChild; kem.e.style.zIndex = 8; kg.innerHTML = `<div style="position:absolute;left:0;bottom:0;width:100%;height:${kw * 1.25}px;z-index:9">${OC}</div>`; kem.dat({ s: 0 }).toi({ s: 1 }, 400, 'nay');
    const them = (html, w, x, y, z) => { const d = document.createElement('div'); d.style.cssText = `position:absolute;left:${kw / 2 + x - w / 2}px;bottom:${y}px;width:${w}px;height:${w}px;z-index:${z}`; d.innerHTML = html; kg.append(d); };
    const day = (ds, ve, loi, lan, khi) => new Promise(r => {
      const n = ds.length, cot = M.L ? n : 3, hg = n / cot, w = Math.min(M.W / cot * .8, (M.H - by - 7 * u) / hg * .94, 27 * u), X = hang(cot, M.W / 2 - Math.min(M.W * .47, w * cot * .62), M.W / 2 + Math.min(M.W * .47, w * cot * .62)), Y = hang(hg, by + 6 * u, M.H - 1 * u);
      let dem = 0; const vs = ds.map((m, i) => { const v = new Vat(ve(m), X[i % cot], Y[Math.floor(i / cot)], w); v.e.style.zIndex = 12; v.dat({ s: 0 }).toi({ s: 1 }, 350, 'nay', i * 60);
        cham(v, async () => { if (dem >= lan) return; const j = dem++; AM.fx('nhac'); v.dien('nay'); await khi(m, j, v); if (!c.ok()) return; AM.fx('dung'); kem.dien('nay'); if (dem >= lan && j === lan - 1) { goiy(null); await wait(500); vs.forEach(q => q.toi({ s: 0 }, 250).then(() => q.xoa())); await wait(280); r(); } }); return v; });
      AM.noi(loi); goiy(() => dem < lan ? [vs[(dem * 2 + s.i) % n]] : null);
    });
    const bay = async (html, w, v, x, y) => { const f = new Vat(html, v.x, v.y, w); f.e.style.zIndex = 40; await f.toi({ x: (v.x + x) / 2, y: Math.min(y, v.y) - 12 * u }, 240, 'ra'); await f.toi({ x, y }, 220, 'vao'); f.xoa(); };
    if (c.dau) { c.dau = false; await AM.noi('i_kem'); if (!c.ok()) return; }
    const day0 = kw * 1.02, buoc = kw * .5, vw = kw * 1.02, chan = kem.y + kh / 2;
    await day(VI, HOP, 'kem1', 3, async (m, j, v) => { const y = day0 + j * buoc, w = vw * (1 - j * .1); await bay(VIEN(m), w, v, kx, chan - y - w / 2); them(VIEN(m), w, 0, y - w * .08, 8 - j); });
    if (!c.ok()) return;
    await day(['cherry', ...tron(['dau', 'sao', 'tim', 'hoa', 'chuoi', 'banhquy', 'keo', 'socola', 'kiwi', 'vietquat', 'keomut', 'donut']).slice(0, 5)], k => vat(k), 'kem2', 3, async (k, j, v) => { const w = kw * .42, x = [0, -.27, .27][j] * kw, y = [day0 + 2 * buoc + kw * .62, day0 + buoc * 1.25, day0 + buoc * .75][j]; await bay(vat(k), w, v, kx + x, chan - y - w / 2); them(vat(k), w, x, y, 12); });
    if (!c.ok()) return;
    const ah = M.L ? 62 * u : 62 * u, a = new Vat(thu(s.ds[s.i]), M.W + ah, by - ah * .3, ah * .833, ah); a.e.style.zIndex = 4; const ax = M.L ? M.W * .8 : M.W * .74; if (!M.L) kem.toi({ x: M.W * .26, s: .92 }, 400); await a.toi({ x: ax }, 600, 'ra'); if (!c.ok()) return; AM.noi('kem3');
    const nh = { x: kem.x, y: kem.y, s: kem.s }, mieng = { x: a.x, y: a.y - ah * .03 };
    /* đầu cây kem mới là chỗ chạm miệng */
    const dk = () => ({ x: kem.x, y: kem.y - kh * .12 });
    await new Promise(r => { keo(kem, { di: () => a.mat(cach(dk(), mieng) < ah * .6 ? 'ha' : ''), tha: async () => {
      if (cach(dk(), mieng) > ah * .62) { a.mat(''); kem.toi(nh, 350); return; }
      kem.khoa = true; goiy(null); a.mat('ha'); await kem.toi({ x: a.x, y: a.y + kh * .16, s: .7 }, 220); for (let i = 0; i < 3; i++) { AM.fx('nhai'); a.dien('nhai', 500); phao(mieng.x, mieng.y, 6, 13); await kem.toi({ s: .5 - i * .22, y: kem.y - 2 * u }, 420); } kem.xoa(); if (!c.ok()) return;
      a.mat('cuoi').dien('mua', 0); AM.fx('xong'); phao(a.x, a.y - ah * .2, 40, 50); await AM.noi('yum' + (1 + ri(3))); await wait(900); r();
    } }); goiy(() => [{ x: kem.x, y: kem.y + kh * .05 }, { x: mieng.x, y: mieng.y + kh * .17 }]); });
    if (!c.ok()) return; await a.toi({ x: M.W + ah }, 400, 'vao'); a.xoa(); if (!c.ok()) return;
  }
  c.xong();
};

/* ===== 12. MẶC ĐỒ: l = loại (m mũ, k kính, c cổ) ===== */
const DOM = {
  vm: ['m', HINH.do3('mu1', 120, 80)],
  tn: ['m', HINH.do3('mu2', 120, 80)],
  cn: ['m', HINH.do3('mu3', 120, 80)],
  kt: ['k', HINH.do3('kinh1', 120, 50)],
  kr: ['k', HINH.do3('kinh2', 120, 50)],
  ng: ['c', HINH.do3('noco', 120, 60)],
  vh: ['c', HINH.do3('vonghoa', 120, 60)]
};
const NEO = { m: [100, 18, 104], k: [100, 94, 118], c: [100, 164, 92] }, TL = { m: 80 / 120, k: 50 / 120, c: .5 };
T.do = async c => {
  const s = c.st, u = M.u; if (!s.ds) { s.ds = T.moi('b_do', ['be', 'gau', 'meo', 'heo', 'cho', 'khi', 'truc', 'tho', 'ga', 'cao', 'sutu', 'ho'], 2); s.i = 0; }
  T.phong('phong'); const by = M.H * (M.L ? .9 : .68);
  nen(dat(M.W / 2, by + 3 * u, Math.min(80 * u, M.W * .86), 16 * u, `<svg viewBox="0 0 200 40" preserveAspectRatio="none">${el(100, 22, 99, 17, '#7A4FB0')}${el(100, 19, 99, 17, '#B48BE8')}${el(100, 18, 84, 12, '#D9BEFF')}</svg>`));
  const gh = M.L ? 88 * u : 100 * u, gw = gh * .74; nen(dat(M.W / 2, by - gh * .47, gw, gh, `<svg viewBox="0 0 148 200"><defs><linearGradient id="kg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE29A"/><stop offset=".5" stop-color="#F5A83A"/><stop offset="1" stop-color="#D9761E"/></linearGradient></defs>${p('M4 80C4 26 34 2 74 2C114 2 144 26 144 80V188Q144 198 134 198H14Q4 198 4 188Z', 'url(#kg)')}${p('M14 82C14 34 40 12 74 12C108 12 134 34 134 82V188H14Z', '#DDF3F8')}${p('M30 150L104 30L122 48L46 180Z', '#fff', 'opacity=".5"')}${st('M9 82C9 30 36 7 74 7C112 7 139 30 139 82V190', '#fff', .85, 2)}</svg>`));
  for (; s.i < s.ds.length; s.i++) {
    const ah = M.L ? 78 * u : 88 * u, aw = ah * .833, a = new Vat(thu(s.ds[s.i], { tran: 1 }) + '<div class="mac" style="position:absolute;inset:0"></div>', M.W / 2, by + 3 * u - ah * .45, aw, ah), mac = a.i.querySelector('.mac'); a.e.style.zIndex = 5; a.dat({ s: 0 }).toi({ s: 1 }, 450, 'nay');
    const neo = l => ({ x: a.x - aw / 2 + (NEO[l][0] + 20) / 240 * aw, y: a.y - ah / 2 + (NEO[l][1] + 44) / 288 * ah, w: NEO[l][2] / 240 * aw });
    const mu = tron(['vm', 'tn', 'cn']).slice(0, 2), ds = [mu[0], 'kt', 'ng', mu[1], 'kr', 'vh'], w = M.L ? Math.min(25 * u, (M.W - gw) / 4 * .82) : 27 * u;
    const cho = i => { if (!M.L) return { x: M.W * (.18 + .32 * (i % 3)), y: by + 13 * u + (M.H - by - 13 * u) * (i < 3 ? .27 : .74) }; const ng = (M.W - gw) / 2, tr = i < 3; return { x: tr ? ng * (i % 2 ? .3 : .68) : M.W - ng * (i % 2 ? .68 : .3), y: M.H * [.24, .53, .8][i % 3] }; };
    if (c.dau || s.i) { AM.noi('i_do'); c.dau = false; }
    await new Promise(r => {
      const tren = {}; let het = false;
      const vs = ds.map((k, i) => {
        const [l, h] = DOM[k], q = cho(i), v = new Vat(`<svg viewBox="0 0 100 ${100 * TL[l]}" style="position:absolute;inset:0;opacity:0"></svg>` + h, q.x, q.y, w, w * TL[l]); v.l = l; v.e.style.zIndex = 12; v.dat({ s: 0 }).toi({ s: 1 }, 350, 'nay', i * 70);
        const ve = () => { if (tren[l] === v) delete tren[l]; v.toi({ x: q.x, y: q.y, s: 1 }, 350); };
        v.ve2 = ve; keo(v, { bat: () => { if (tren[l] === v) delete tren[l]; }, tha: async () => {
          if (het || cach(v, a) > ah * .52) return ve();
          const n = neo(l); if (tren[l] && tren[l] !== v) tren[l].ve2(); tren[l] = v; v.e.style.zIndex = { c: 7, k: 8, m: 9 }[l]; await v.toi({ x: n.x, y: n.y, s: n.w / w }, 200); AM.fx('dung'); phao(n.x, n.y, 12, 18); v.dien('nay'); a.mat('cuoi'); setTimeout(() => het || a.mat(''), 800);
          if (Object.keys(tren).length === 3 && !het) {
            het = true; vs.forEach(z => z.khoa = true); goiy(null); await wait(900); if (!c.ok()) return;
            /* gắn đồ vào người để nhảy cùng nhau */
            for (const L of ['c', 'k', 'm']) { const z = tren[L], n = NEO[L], d = document.createElement('div'); d.style.cssText = `position:absolute;left:${(n[0] + 20 - n[2] / 2) / 2.4}%;top:${(n[1] + 44 - n[2] * TL[L] / 2) / 2.88}%;width:${n[2] / 2.4}%;height:${n[2] * TL[L] / 2.88}%`; d.innerHTML = DOM[ds[vs.indexOf(z)]][1]; mac.append(d); z.xoa(); }
            vs.filter(z => z.e.isConnected).forEach(z => z.toi({ s: 0 }, 250).then(() => z.xoa())); a.mat('cuoi').dien('mua', 0); AM.fx('xong'); phao(a.x, a.y - ah * .2, 54, 65); await AM.noi('do1'); await wait(1700); r();
          } else khen0(); } }); return v;
      });
      const khen0 = () => { if (ri(2)) khen(); };
      goiy(() => { const v = vs.find(z => !tren[z.l]); return v && [v, neo(v.l)]; });
    });
    if (!c.ok()) return; await a.toi({ s: 0 }, 300, 'vao'); a.xoa(); if (!c.ok()) return;
  }
  c.xong();
};
T.DOM = DOM; T.NEO = NEO; T.TLD = TL; T.VIEN = VIEN; T.OC = OC; T.LUNG = LUNG; T.MAT = MAT;
})();
