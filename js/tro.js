/* Bong bóng, ghép bóng, trốn tìm.
   Mỗi trò là hàm async (c): c.st giữ trạng thái khi xoay màn hình, c.ok() còn đang chơi, c.xong() khi hết lượt. */
(() => {
const { M, Vat, keo, cham, goiy, phao, khen, cach, wait, tron, ri, rnd, hang, san } = K, { thu, dau, vat, may, cay, st, p, el } = HINH;
const T = window.TRO = {};
const nen = h => { const d = document.createElement('div'); d.className = 'nen'; d.innerHTML = h; san.append(d); return d; };
const bong = (x, y, w) => `<div style="left:${x - w / 2}px;top:${y - w * .07}px;width:${w}px;height:${w * .14}px;border-radius:50%;background:#40204a;opacity:.13"></div>`;
const dat = (x, y, w, h, svg, z = '') => `<div style="left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;${z}">${svg}</div>`;
T.nen = nen; T.dat = dat;
/* phông 3D (cong-cu/canh3d.py): n- ngang, d- dọc; mờ thì làm nền cho trò xếp thẻ */
T.phong = (k, mo) => { const d = nen(`<div class="phong${mo ? ' mo3' : ''}" style="background-image:url(img/${M.L ? 'n' : 'd'}-${k}.webp)"></div>`); d.style.zIndex = 0; return d; };
/* chọn ngẫu nhiên nhưng không lặp lại lựa chọn của mấy lần mở trước */
T.moi = (khoa, ds, n = 1) => { const L = K.luu, q = L.qua = L.qua || {}, cu = q[khoa] || [], f = tron(ds.filter(x => !cu.includes(x))), r = [...f, ...tron(ds.filter(x => cu.includes(x)))].slice(0, n); q[khoa] = [...r, ...cu].filter((x, i, a) => a.indexOf(x) === i).slice(0, Math.floor(ds.length * .6)); K.ghi(); return r; };
T.canhMoi = (s, khoa, ds) => s.canh || (s.canh = T.moi('c_' + khoa, ds)[0]);
/* đồi cỏ dùng chung */
const DOI = (y, h = Math.min(M.H - y, 55 * M.u)) => `<div style="left:0;right:0;top:${y + h * .9}px;bottom:0;background:#86C873"></div><div style="left:0;right:0;top:${y - h * .3}px;height:${h * 1.3}px"><svg viewBox="0 0 1000 300" preserveAspectRatio="none">${p('M0 90C160 10 330 20 480 80C640 140 800 20 1000 60V300H0Z', '#A9DB8B')}${p('M0 130C200 70 360 130 560 110C740 90 860 80 1000 120V300H0Z', '#86C873')}</svg></div>`;
T.DOI = DOI;
const troi = (n = 3, dung) => { let s = ''; for (let i = 0; i < n; i++) s += `<div class="${dung ? '' : 'troi'}" style="left:${[4, 58, 32][i]}%;top:${[8, 14, 25][i]}%;width:${[30, 24, 19][i] * M.u}px;height:${[15, 12, 9.5][i] * M.u}px;animation-delay:${-i * 17}s">${may('#fff', .92)}</div>`; return s; };
T.may = troi;
/* ống kính tiến độ, q từ 0 đến 1 */
T.THANH = q => `<div class="kinh ong"><i style="width:${12 + 88 * Math.min(1, q)}%"><b>${vat('sao')}</b></i></div>`;

/* ===== 2. BONG BÓNG ===== */
T.bong = async c => {
  const s = c.st, u = M.u; s.n = s.n || 0; const DICH = 20;
  T.phong(T.canhMoi(s, 'bong', ['dongco', 'trangtrai', 'baibien', 'tuyet', 'keo', 'bien', 'vutru', 'ruoc', 'rung'])); const DEM = 'vutru ruoc'.includes(s.canh); s.ban = s.ban || T.moi('b_bong', HINH.THU)[0];
  const ban = new Vat(thu(s.ban), M.W * .5, M.H - 11 * u, 25 * u, 30 * u); ban.e.style.zIndex = 1; cham(ban, () => { ban.dien('nay'); AM.fx('boing'); });
  const thanh = new Vat('', M.W / 2, 7 * u, 44 * u, 6 * u); thanh.e.style.zIndex = 40;
  const ve = () => thanh.i.innerHTML = T.THANH(s.n / DICH); ve();
  const co = tron([...HINH.THU, ...tron(['tao', 'chuoi', 'sao', 'tim', 'oto', 'vit', 'hoa', 'thuyen', 'dau', 'qua', 'trang', 'khunglong', 'caheo', 'cavoi', 'kylan', 'rua', 'cu', 'tenlua', 'cauvong', 'gaubong', 'cupcake', 'kemly', 'huou', 'canhcut', 'nam', 'cam', 'nho', 'cherry', 'cua', 'ong', 'cahe', 'maybay']).slice(0, 14), 'buom1', 'buom3', 'buom5']); let j = 0; const bs = new Set(), CM = ['#FF9DB5', '#FFD15C', '#8CE0A0', '#9CC8FF', '#D0A8FF', '#FFB07A'];
  const sinh = dau => {
    const k = co[j++ % co.length], w = rnd(23, 32) * u, laThu = HINH.THU.includes(k);
    const b = new Vat(`<div class="bb" style="--c:${CM[j % 6]}"></div>` + (laThu ? HINH.dau(k) : vat(k)), rnd(w * .55, M.W - w * .55), dau ? rnd(M.H * .25, M.H * .8) : M.H + w, w); b.k = k; b.x0 = b.x; b.t = rnd(0, 9); b.vy = rnd(6.5, 11) * u; b.e.style.zIndex = 10; bs.add(b);
    cham(b, async () => {
      if (b.no) return; b.no = true; bs.delete(b); AM.fx('pop'); s.n++; ve(); thanh.dien('nay'); phao(b.x, b.y, 12, 20);
      b.e.style.pointerEvents = 'none'; b.i.querySelector('.bb').style.display = 'none'; AM.noi(b.k.replace(/\d$/, '')); ban.mat('cuoi'); clearTimeout(ban.q); ban.q = setTimeout(() => ban.mat(''), 700);
      await b.toi({ s: 1.45, y: b.y - 6 * u }, 260, 'nay'); await wait(420); await b.toi({ y: M.H + b.w, s: .8, r: rnd(-60, 60) }, 620, 'vao'); b.xoa();
      if (s.n >= DICH && c.ok() && !s.het) { s.het = true; AM.fx('xong'); phao(M.W / 2, M.H / 2, 50, 70); await khen(); c.xong(); }
    });
  };
  for (let i = 0; i < 6; i++) sinh(i < 5); if (c.dau) { AM.noi('i_bong'); c.dau = false; }
  goiy(() => { const b = [...bs].find(b => b.y > M.H * .2 && b.y < M.H * .8); return b && [{ x: b.x, y: b.y - 6 * u }]; });
  let t0 = performance.now(), nx = 0;
  (function v(t) {
    if (!c.ok()) return; const d = Math.min(.05, Math.max(0, (t - t0) / 1000)); t0 = t; nx -= d; if (bs.size < 7 && nx < 0 && !s.het) { sinh(); nx = .7; }
    for (const b of bs) { b.t += d; b.y -= b.vy * d; b.x = b.x0 + Math.sin(b.t * 1.1) * 3 * u; b.r = Math.sin(b.t * .9) * 6; b.ve(); if (b.y < -b.w) { bs.delete(b); b.xoa(); } }
    requestAnimationFrame(v);
  })(t0);
};

/* ===== 4. TRỐN TÌM ===== */
const CHO = {
  bui: HINH.do3('bui', 200, 130), hop: HINH.do3('hopqua', 200, 130), leu: HINH.do3('leu2', 200, 130), goc: HINH.do3('goc', 200, 130)
};
T.tron = async c => {
  const s = c.st, u = M.u; if (!s.v) { const a = tron(HINH.THU); s.v = [0, 1, 2, 3].map(i => { const h = tron([...a.slice(i * 3, i * 3 + 3), a[(i * 3 + 5) % 12]]); return { h, d: h[ri(4)] }; }); s.i = 0; }
  T.phong(T.canhMoi(s, 'tron', ['dongco', 'trangtrai', 'rung', 'tuyet', 'khunglong', 'keo', 'baibien']));
  const loai = ['bui', 'hop', 'leu', 'goc'], n = 4, w = M.L ? Math.min(M.W / 4 * .88, 50 * u) : 43 * u, hh = w * .65;
  const vt = M.L ? hang(4, M.W / 2 - Math.min(M.W / 2, w * 2.3), M.W / 2 + Math.min(M.W / 2, w * 2.3)).map((x, i) => ({ x, y: M.H * (i % 2 ? .77 : .67) })) : [[.27, .5], [.73, .54], [.27, .8], [.73, .84]].map(a => ({ x: a[0] * M.W, y: a[1] * M.H }));
  const hoi = new Vat('', M.W / 2, (M.L ? 14 : 17) * u, (M.L ? 24 : 30) * u); hoi.e.style.zIndex = 40;
  if (c.dau) { await AM.noi('i_tron'); c.dau = false; if (!c.ok()) return; }
  for (; s.i < s.v.length; s.i++) {
    const { h, d } = s.v[s.i], cn = tron(loai);
    hoi.i.innerHTML = `<svg viewBox="0 0 120 120">${el(60, 60, 58, 58, '#fff')}${st('M60 9a51 51 0 1 1 0 102a51 51 0 1 1 0 -102', '#8CC97A', .9, 3)}</svg><div style="position:absolute;inset:12%">${dau(d)}</div>`; hoi.dien('nay');
    await new Promise(r => {
      const vs = vt.map((q, i) => {
        const th = w * .92, a = new Vat(thu(h[i]), q.x, q.y + hh * .12, th * .833, th); a.e.style.zIndex = 10 + (M.L ? i % 2 : i >> 1) * 5; const leu = cn[i] === 'leu'; a.y0 = q.y + hh * (leu ? .24 : .1); a.dat({ y: a.y0, s: .8 }); a.e.style.opacity = 0;
        const b = new Vat(CHO[cn[i]], q.x, q.y, w, hh); b.e.style.zIndex = 11 + (M.L ? i % 2 : i >> 1) * 5; b.dat({ s: 0 }).toi({ s: 1 }, 400, 'nay', i * 90).then(() => a.e.style.opacity = 1); b.a = a; b.k = h[i];
        /* thú cao hơn chỗ nấp nên phải thu xuống: cắt phần thừa bên dưới */
        a.e.style.clipPath = `inset(-60% -30% ${leu ? 34 : 24}% -30%)`;
        cham(b, async () => {
          if (b.ban) return; b.ban = true; b.dien('lac', 500); AM.fx('xao');
          if (b.k === d) {
            vs.forEach(z => z.khoa = true); goiy(null); a.mat('cuoi'); AM.fx('boing'); await a.toi({ y: q.y - hh * .72, s: 1 }, 420, 'nay'); AM.fx('dung'); phao(a.x, a.y - w * .2, 34); await AM.noi('uoa'); await wait(500); r();
          } else { await a.toi({ y: q.y - hh * .5 }, 300, 'nay'); AM.noi('khong'); a.dien('lac', 500); await wait(1000); await a.toi({ y: a.y0 }, 300); b.ban = false; }
        }); return b;
      });
      s.vs = vs; AM.noi('t_' + d);
      /* bạn đang trốn thỉnh thoảng ló tai ra */
      (async () => { const b = vs.find(z => z.k === d); await wait(2600); while (c.ok() && !b.ban && b.e.isConnected) { b.dien('lac', 500); AM.fx('xao'); await b.a.toi({ y: b.y - hh * .32 }, 420); await wait(800); if (b.ban) break; await b.a.toi({ y: b.a.y0 }, 380); await wait(3000); } })();
      goiy(() => [vs.find(z => z.k === d)]);
    });
    if (!c.ok()) return; for (const v of s.vs) { v.a.toi({ s: 0 }, 260); v.toi({ s: 0 }, 300).then(() => { v.xoa(); v.a.xoa(); }); } await wait(380); if (!c.ok()) return;
  }
  c.xong();
};
})();
