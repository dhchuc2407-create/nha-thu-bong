/* Bong bóng, ghép bóng, trốn tìm.
   Mỗi trò là hàm async (c): c.st giữ trạng thái khi xoay màn hình, c.ok() còn đang chơi, c.xong() khi hết lượt. */
(() => {
const { M, Vat, keo, cham, goiy, phao, khen, cach, wait, tron, ri, rnd, hang, san } = K, { thu, dau, vat, may, cay, st, p, el } = HINH;
const T = window.TRO = {};
const nen = h => { const d = document.createElement('div'); d.className = 'nen'; d.innerHTML = h; san.append(d); return d; };
const bong = (x, y, w) => `<div style="left:${x - w / 2}px;top:${y - w * .07}px;width:${w}px;height:${w * .14}px;border-radius:50%;background:#40204a;opacity:.13"></div>`;
const dat = (x, y, w, h, svg, z = '') => `<div style="left:${x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;${z}">${svg}</div>`;
T.nen = nen; T.dat = dat;
/* đồi cỏ dùng chung */
const DOI = (y, h = Math.min(M.H - y, 55 * M.u)) => `<div style="left:0;right:0;top:${y + h * .9}px;bottom:0;background:#86C873"></div><div style="left:0;right:0;top:${y - h * .3}px;height:${h * 1.3}px"><svg viewBox="0 0 1000 300" preserveAspectRatio="none">${p('M0 90C160 10 330 20 480 80C640 140 800 20 1000 60V300H0Z', '#A9DB8B')}${p('M0 130C200 70 360 130 560 110C740 90 860 80 1000 120V300H0Z', '#86C873')}<path d="M0 150C200 90 360 150 560 130C740 110 860 100 1000 140" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="3" stroke-dasharray="9 10" vector-effect="non-scaling-stroke"/></svg></div>`;
T.DOI = DOI;
const troi = (n = 3, dung) => { let s = ''; for (let i = 0; i < n; i++) s += `<div class="${dung ? '' : 'troi'}" style="left:${[4, 58, 32][i]}%;top:${[8, 14, 25][i]}%;width:${[30, 24, 19][i] * M.u}px;height:${[15, 12, 9.5][i] * M.u}px;animation-delay:${-i * 17}s">${may('#fff', .92)}</div>`; return s; };
T.may = troi;
/* ống kính tiến độ, q từ 0 đến 1 */
T.THANH = q => `<div class="kinh ong"><i style="width:${12 + 88 * Math.min(1, q)}%"><b>${vat('sao')}</b></i></div>`;

/* ===== 2. BONG BÓNG ===== */
T.bong = async c => {
  const s = c.st, u = M.u; s.n = s.n || 0; const DICH = 20;
  san.style.background = 'linear-gradient(#5FC3E4,#BDEBE6 75%)';
  nen(troi(3) + DOI(M.H * .84) + dat(M.W * .1, M.H * .74, 20 * u, 32 * u, cay()) + dat(M.W * .91, M.H * .77, 16 * u, 26 * u, cay('#F2A65A', '#D07A34')));
  const ban = new Vat(thu('tho'), M.W * .5, M.H - 11 * u, 25 * u, 30 * u); ban.e.style.zIndex = 1; cham(ban, () => { ban.dien('nay'); AM.fx('boing'); });
  const thanh = new Vat('', M.W / 2, 7 * u, 44 * u, 6 * u); thanh.e.style.zIndex = 40;
  const ve = () => thanh.i.innerHTML = T.THANH(s.n / DICH); ve();
  const co = tron([...HINH.THU, 'tao', 'chuoi', 'sao', 'tim', 'oto', 'vit', 'hoa', 'buom', 'bong', 'thuyen', 'dau', 'qua', 'trang']); let j = 0; const bs = new Set(), CM = ['#FF9DB5', '#FFD15C', '#8CE0A0', '#9CC8FF', '#D0A8FF', '#FFB07A'];
  const sinh = dau => {
    const k = co[j++ % co.length], w = rnd(23, 32) * u, laThu = HINH.THU.includes(k);
    const b = new Vat(`<div class="bb" style="--c:${CM[j % 6]}"></div>` + (laThu ? HINH.dau(k) : vat(k)), rnd(w * .55, M.W - w * .55), dau ? rnd(M.H * .25, M.H * .8) : M.H + w, w); b.k = k; b.x0 = b.x; b.t = rnd(0, 9); b.vy = rnd(6.5, 11) * u; b.e.style.zIndex = 10; bs.add(b);
    cham(b, async () => {
      if (b.no) return; b.no = true; bs.delete(b); AM.fx('pop'); s.n++; ve(); thanh.dien('nay'); phao(b.x, b.y, 12, 20);
      b.e.style.pointerEvents = 'none'; b.i.querySelector('.bb').style.display = 'none'; AM.noi(b.k); ban.mat('cuoi'); clearTimeout(ban.q); ban.q = setTimeout(() => ban.mat(''), 700);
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

/* ===== 3. GHÉP BÓNG ===== */
T.hinh = async c => {
  const s = c.st, u = M.u; if (!s.v) { const bo2 = [['gau', 'truc'][ri(2)], ['heo', 'meo'][ri(2)]], a = tron(HINH.THU).filter(k => !bo2.includes(k)), b = tron(['oto', 'thuyen', 'sao', 'vit', 'hoa', 'tao', 'nam', 'buom', 'non', 'ca', 'trang', 'chuoi']); s.v = [a.slice(0, 2), b.slice(0, 3), a.slice(2, 5), [...b.slice(3, 5), ...a.slice(5, 7)]]; s.i = 0; }
  san.style.background = '#B9A7E8';
  const sy = M.H * .5; nen(`<div style="inset:0"><svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">${Array.from({ length: 24 }, (_, i) => `<g transform="translate(${(i % 6) * 180 + (Math.floor(i / 6) % 2) * 90 - 10} ${Math.floor(i / 6) * 150 + 10}) scale(.5)" opacity=".3">${p('M50 9L62 35L90 38L69 57L75 86L50 71L25 86L31 57L10 38L38 35Z', '#fff', 'stroke="#fff" stroke-width="12" stroke-linejoin="round"')}</g>`).join('')}</svg></div>
<div style="left:0;right:0;top:${sy}px;bottom:0;background:#8E78CF"></div><div style="left:0;right:0;top:${sy}px;height:${3.4 * u}px;background:#FFF6E2"></div><div style="left:0;right:0;top:${sy + 6.4 * u}px;border-top:3px dashed rgba(255,255,255,.55)"></div>`);
  const ve = k => HINH.THU.includes(k) ? thu(k) : vat(k);
  for (; s.i < s.v.length; s.i++) {
    const ds = s.v[s.i], n = ds.length, hai = !M.L && n === 4, cot = hai ? 2 : n;
    const w = Math.min(M.W / cot * .84, sy * (hai ? .4 : .76), 42 * u), rong = Math.min(M.W, cot * w * 1.5), X = hang(cot, (M.W - rong) / 2, (M.W + rong) / 2);
    const o = (i, tr) => ({ x: X[i % cot], y: hai ? (tr ? sy * .3 + (i >> 1) * sy * .45 : sy + (M.H - sy) * (.3 + (i >> 1) * .45)) : tr ? sy - w * .5 : sy + (M.H - sy) * .55 });
    const bo = ds.map((k, i) => { const q = o(i, 1), v = new Vat(ve(k).replace('class="', 'class="sil '), q.x, q.y, w); v.k = k; v.dat({ s: 0 }).toi({ s: 1 }, 400, 'nay', i * 100); return v; });
    let con = n; if (c.dau) { AM.noi('i_hinh'); c.dau = false; }
    await new Promise(r => {
      let ord; do ord = tron(ds); while (n > 1 && ord.every((k, i) => k === ds[i]));
      const vs = ord.map((k, i) => {
        const h = o(i, 0), v = new Vat(ve(k), h.x, h.y, w); v.k = k; v.e.style.zIndex = 10; v.dat({ s: 0 }).toi({ s: .92 }, 400, 'nay', 300 + i * 100);
        keo(v, {
          tha: async () => {
            const b = bo.filter(b => !b.day).sort((a, b) => cach(a, v) - cach(b, v))[0];
            if (b && b.k === k && cach(b, v) < w * .62) {
              v.khoa = b.day = true; v.e.style.zIndex = 4; await v.toi({ x: b.x, y: b.y, s: 1 }, 200); b.e.style.visibility = 'hidden'; v.dien('nay').mat('cuoi'); AM.fx('dung'); phao(v.x, v.y, 16, 26); AM.noi(k);
              if (!--con) { goiy(null); await wait(1100); if (!c.ok()) return; vs.forEach(q => q.dien('mua', 0)); khen(); await wait(1600); r(); }
            } else { if (b && cach(b, v) < w * .62) { AM.fx('sai'); AM.noi('no' + (1 + ri(2))); b.dien('lac', 500); } v.toi({ ...h, s: .92 }, 420); }
          }
        }); return v;
      });
      goiy(() => { const v = vs.find(q => !q.khoa); return v && [v, bo.find(b => b.k === v.k)]; }); s.vs = [...vs, ...bo];
    });
    if (!c.ok()) return; AM.fx('vut'); s.vs.forEach((v, i) => v.toi({ x: v.x - M.W }, 480, 'vao', i * 30).then(() => v.xoa())); await wait(560); if (!c.ok()) return;
  }
  c.xong();
};

/* ===== 4. TRỐN TÌM ===== */
const CHO = {
  bui: `<svg viewBox="0 0 200 130">${p('M8 128C-8 96 12 66 38 68C36 34 78 18 98 40C118 10 166 26 164 62C192 60 208 98 192 128Z', '#4FA564')}${p('M8 128C0 112 2 98 8 88C30 116 160 118 196 100Q198 116 192 128Z', '#2F7F4B', 'opacity=".5"')}${st('M22 112C14 92 24 78 44 80C46 52 78 40 98 58C116 34 152 44 152 74C176 74 186 92 180 112', '#DFFFC9', .6, 3)}${[[52, 92], [104, 78], [150, 98]].map(a => el(a[0], a[1], 8, 8, '#EF5A47') + el(a[0] - 2, a[1] - 3, 2.5, 2.5, '#fff', 'opacity=".7"')).join('')}</svg>`,
  hop: `<svg viewBox="0 0 200 130">${p('M18 28H182V120Q182 128 174 128H26Q18 128 18 120Z', '#5AA9E6')}${p('M18 104Q100 116 182 104V120Q182 128 174 128H26Q18 128 18 120Z', '#40204a', 'opacity=".13"')}${p('M8 18Q8 12 14 12H186Q192 12 192 18V36Q192 42 186 42H14Q8 42 8 36Z', '#3F8FD0')}${st('M20 27H180M32 114V54M168 114V54', '#fff', .7, 3)}<g transform="translate(68 50) scale(.62)">${HINH.vat('sao').replace(/<svg[^>]*>|<\/svg>/g, '')}</g></svg>`,
  leu: `<svg viewBox="0 0 200 130">${p('M100 0L196 122Q198 128 190 128H10Q2 128 4 122Z', '#FF9A4D')}${p('M100 0L70 128H36L88 10Z M100 0L130 128H164L112 10Z', '#FFF3DC')}${p('M100 44L128 128H72Z', '#A8512A')}${p('M100 44L72 128H54Q92 100 100 44Z', '#FFC83D')}${st('M92 22L22 116M108 22L178 116', '#8A3F14', .35, 3)}</svg>`,
  goc: `<svg viewBox="0 0 200 130">${p('M34 24C34 4 166 4 166 24V100C168 114 182 118 190 128H10C18 118 32 114 34 100Z', '#A66E42')}${p('M134 32Q150 30 166 24V100C168 114 182 118 190 128H140C146 100 138 60 134 32Z', '#40204a', 'opacity=".15"')}${el(100, 24, 66, 16, '#EBC48F')}${el(100, 24, 42, 9.5, 'none', 'stroke="#B98350" stroke-width="4"')}${el(100, 24, 18, 4, '#B98350')}${st('M56 50V108M84 56V118M118 54V112', '#5F3418', .4, 3.4)}${p('M14 128C10 112 22 108 28 118C30 104 44 106 42 128Z', '#5DB05A')}</svg>`
};
T.tron = async c => {
  const s = c.st, u = M.u; if (!s.v) { const a = tron(HINH.THU); s.v = [0, 1, 2, 3].map(i => { const h = tron([...a.slice(i * 3, i * 3 + 3), a[(i * 3 + 5) % 12]]); return { h, d: h[ri(4)] }; }); s.i = 0; }
  san.style.background = 'linear-gradient(#8ED9EC,#E6F7DC 60%)';
  nen(troi(2) + DOI(M.H * (M.L ? .5 : .32)) + dat(M.W * (M.L ? .13 : .07), M.H * (M.L ? .38 : .27), 26 * u, 42 * u, cay()) + dat(M.W * .95, M.H * (M.L ? .36 : .25), 23 * u, 37 * u, cay('#7CC36A', '#4E9A50')) + [.18, .4, .63, .86].map((x, i) => dat(M.W * x, M.H * (i % 2 ? .95 : .92), 9 * u, 9 * u, vat('hoa', ['#FF7FA0', '#fff', '#FFB13D', '#B07BE0'][i]))).join(''));
  const loai = Object.keys(CHO), n = 4, w = M.L ? Math.min(M.W / 4 * .88, 50 * u) : 43 * u, hh = w * .65;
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
