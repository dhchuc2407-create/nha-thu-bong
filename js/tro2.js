/* Tàu màu, gõ đàn, tô màu */
(() => {
const { M, Vat, keo, cham, goiy, phao, khen, cach, wait, tron, ri, rnd, hang, san } = K, { thu, dau, vat, cay, st, p, el } = HINH, T = TRO, { nen, dat, DOI } = T;
const MAU = { do: '#EF4B45', vang: '#FFC83D', xanh: '#3F8FD9', la: '#4FAE5B', hong: '#FF8DB0', tim: '#9464D6', cam: '#FF8A33', nau: '#9A6238' };

/* ===== 5. TÀU MÀU SẮC ===== */
const banh = (x, y, r) => `<g class="bx">${el(x, y, r, r, '#4A3560')}${el(x, y, r * .52, r * .52, '#FFF3DC')}<path d="M${x - r * .5} ${y}H${x + r * .5}M${x} ${y - r * .5}V${y + r * .5}" stroke="#4A3560" stroke-width="2.5"/></g>`;
const DAU = `<svg viewBox="0 0 130 120">${p('M8 14H62Q66 14 66 20V94H12Q8 94 8 88Z', '#3F76C2')}${p('M2 6Q2 2 8 2H66Q72 2 72 8V16H2Z', '#EF5A47')}${p('M18 26H54V58H18Z', '#D8F1FA')}${p('M60 44H108Q122 46 122 66V94H60Z', '#4F8FE0')}${p('M86 44V22H80V12H106V22H100V44Z', '#EF5A47')}${p('M8 80H122V94H12Q8 94 8 88Z', '#40204a', 'opacity=".15"')}${el(122, 66, 6, 8, '#FFE27A')}${p('M118 84L130 100H112Z', '#FFC83D')}${st('M66 54H106Q113 56 114 66V76M14 72H58', '#fff', .7, 2.6)}${el(86, 66, 3.6, 4.6, '#3A2A3F')}${el(104, 66, 3.6, 4.6, '#3A2A3F')}<path d="M90 74Q95 79 100 74" fill="none" stroke="#3A2A3F" stroke-width="3" stroke-linecap="round"/>${banh(30, 98, 18)}${banh(74, 102, 14)}${banh(104, 102, 14)}</svg>`;
const TOA = c => `<svg viewBox="0 0 110 120">${p('M-12 88H8V94H-12Z', '#4A3560')}${p('M4 46H106V84Q106 94 96 94H14Q4 94 4 84Z', c)}${p('M4 80H106V84Q106 94 96 94H14Q4 94 4 84Z', '#40204a', 'opacity=".15"')}${p('M0 41Q0 38 3 38H107Q110 38 110 41V51H0Z', c)}${p('M0 41Q0 38 3 38H107Q110 38 110 41V51H0Z', '#fff', 'opacity=".35"')}${st('M12 64H98', '#fff', .85, 3)}${banh(28, 102, 14)}${banh(82, 102, 14)}</svg>`;
T.tau = async c => {
  const s = c.st, u = M.u; if (!s.v) { const m = tron(['do', 'vang', 'xanh', 'la', 'hong', 'tim', 'cam']); s.v = [m.slice(0, 2), m.slice(2, 5), tron(['do', 'vang', 'xanh', 'la'])  .slice(0, 3)]; s.i = 0; }
  san.style.background = 'linear-gradient(#FFD0A8,#FFF0CF 60%)';
  const ry = M.H * (M.L ? .88 : .78);
  nen(`<div style="left:0;right:0;bottom:${M.H - ry - 2 * u}px;height:${36 * u}px"><svg viewBox="0 0 1000 300" preserveAspectRatio="none">${p('M0 160Q140 20 300 150Q430 40 590 140Q760 10 1000 130V300H0Z', '#F4B98B')}${p('M0 220Q180 90 380 200Q560 110 720 200Q880 120 1000 190V300H0Z', '#8CC987')}</svg></div>` + dat(M.W * .09, ry - 17 * u, 18 * u, 29 * u, cay()) + dat(M.W * .93, ry - 15 * u, 15 * u, 24 * u, cay('#F2A65A', '#D07A34')) + T.may(2) +
    `<div style="left:0;right:0;top:${ry}px;bottom:0;background:#7CBF6F"></div><div style="left:0;right:0;top:${ry - .4 * u}px;height:${4 * u}px"><svg viewBox="0 0 1000 40" preserveAspectRatio="none">${Array.from({ length: 34 }, (_, i) => p(`M${i * 30 + 4} 8h12v28h-12Z`, '#A8683F')).join('')}${p('M0 6H1000V14H0Z', '#6A5580')}</svg></div>`);
  const DC = ['bong', 'sao', 'tim', 'oto', 'qua', 'hoa', 'nam', 'non'];
  for (; s.i < s.v.length; s.i++) {
    const ms = s.v[s.i], n = ms.length, tw = Math.min(33 * u, M.W / (n + 1.7)), th = tw * 120 / 110, dw = tw * 1.18, tong = dw + n * tw * 1.06, x0 = (M.W - tong) / 2;
    const tau = new Vat('<div style="position:relative;width:100%;height:100%"></div>', -tong, ry - th * .44, tong, th); tau.e.style.zIndex = 5; const kh = tau.i.firstChild;
    kh.innerHTML = ms.map((m, i) => `<div class="toa" style="position:absolute;left:${i * tw * 1.06}px;top:0;width:${tw}px;height:${th}px"><div class="hang" style="position:absolute;left:6%;right:6%;bottom:52%;height:46%"></div>${TOA(MAU[m])}</div>`).join('') + `<div style="position:absolute;right:0;top:0;width:${dw}px;height:${th}px">${DAU}</div><div style="position:absolute;right:${dw * .6}px;bottom:46%;width:${dw * .3}px;height:${dw * .27}px">${dau('gau')}</div>`;
    AM.fx('coi'); tau.i.classList.add('run'); await tau.toi({ x: M.W / 2 }, 1300, 'ra'); tau.i.classList.remove('run'); if (!c.ok()) return;
    const tx = i => tau.x - tong / 2 + i * tw * 1.06 + tw / 2, ty = tau.y;
    const moi = n === 2 ? 2 : 2, ds = tron(ms.flatMap(m => tron(DC).slice(0, moi).map(k => ({ k, m })))), cot = M.L ? ds.length : ds.length === 4 ? 2 : 3, hangs = Math.ceil(ds.length / cot);
    const tren = M.L ? 17 * u : 26 * u, duoi = ry - th - 2 * u, w = Math.min(M.W / cot * .74, (M.L ? 25 : 30) * u, (duoi - tren) / hangs * .9), X = hang(cot, M.W / 2 - Math.min(M.W * .46, cot * w * .72), M.W / 2 + Math.min(M.W * .46, cot * w * .72));
    let con = ds.length; if (c.dau) { AM.noi('i_tau'); c.dau = false; }
    await new Promise(r => {
      const slot = ms.map(() => 0);
      const vs = ds.map((d, i) => {
        const h = { x: X[i % cot], y: tren + (duoi - tren) * (Math.floor(i / cot) + .5) / hangs }, v = new Vat(vat(d.k, MAU[d.m]), h.x, h.y, w); v.d = d; v.e.style.zIndex = 10; v.dat({ s: 0 }).toi({ s: 1 }, 350, 'nay', i * 70);
        keo(v, {
          bat: () => AM.noi('m_' + d.m),
          tha: async () => {
            const g = ms.map((m, j) => ({ j, d: Math.abs(tx(j) - v.x) + Math.max(0, ty - th * .7 - v.y) * .9 })).sort((a, b) => a.d - b.d)[0], gan = g.d < tw * .62 && v.y > ty - th * 1.25;
            if (gan && ms[g.j] === d.m) {
              v.khoa = true; const k = slot[g.j]++; await v.toi({ x: tx(g.j) + (k ? .21 : -.21) * tw, y: ty - th * .26, s: tw * .5 / w }, 230); v.xoa();
              const t = document.createElement('div'); t.style.cssText = `position:absolute;width:57%;aspect-ratio:1;bottom:-6%;left:${k ? 47 : -4}%`; t.innerHTML = vat(d.k, MAU[d.m]); kh.children[g.j].firstChild.append(t); AM.fx('dung'); phao(tx(g.j), ty - th * .4, 12, 18); tau.dien('nay');
              if (!--con) { goiy(null); await wait(500); if (!c.ok()) return; phao(M.W / 2, M.H * .4, 40, 60); AM.noi('tau'); AM.fx('coi'); await wait(900); AM.fx('xinh'); tau.i.classList.add('run'); await tau.toi({ x: M.W + tong }, 2000, 'vao'); tau.xoa(); await wait(200); r(); }
            } else { if (gan) { AM.fx('sai'); AM.noi('no' + (1 + ri(2))); } v.toi({ ...h, s: 1 }, 420); }
          }
        }); return v;
      });
      goiy(() => { const v = vs.find(q => !q.khoa); return v && [v, { x: tx(ms.indexOf(v.d.m)), y: ty - th * .2 }]; });
    });
    if (!c.ok()) return;
  }
  c.xong();
};

/* ===== 7. GÕ ĐÀN ===== */
const BAI = [[0, 0, 4, 4, 5, 5, 4, 3, 3, 2, 2, 1, 1, 0], [0, 1, 2, 0, 0, 1, 2, 0, 2, 3, 4, 2, 3, 4]], NOT = [72, 74, 76, 77, 79, 81, 83, 84];
const MD = ['#EF4B45', '#FF8A33', '#FFC83D', '#6CC05B', '#2FB3A6', '#3F8FD9', '#7C62D2', '#F071A6'];
T.dan = async c => {
  const s = c.st, u = M.u; s.i = s.i || 0; s.j = s.j || 0; AM.nen(false);
  san.style.background = '#7A5BB5'; const by = M.H * (M.L ? .4 : .31);
  nen(`<div style="inset:0"><svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMin slice">${p('M200 0L60 600H420Z', '#fff', 'opacity=".09"')}${p('M800 0L580 600H940Z', '#fff', 'opacity=".09"')}</svg></div>
<div style="left:0;right:0;top:${by}px;bottom:0;background:#D9925A"></div><div style="left:0;right:0;top:${by}px;height:${1.8 * u}px;background:#F2B981"></div>
<div style="left:0;right:0;top:0;height:${13 * u}px"><svg viewBox="0 0 1000 100" preserveAspectRatio="none">${p('M0 0H1000V46' + Array.from({ length: 10 }, (_, i) => `Q${950 - i * 100} 130 ${900 - i * 100} 46`).join('') + 'Z', '#EF5A47')}</svg></div>`);
  const bn = s.b || (s.b = tron(['ech', 'khi', 'tho', 'meo', 'ga', 'gau', 'heo']).slice(0, 4)), aw = Math.min(M.W / 4.9, 34 * u, (by - 12 * u) * .95);
  const ban = bn.map((k, i) => { const X = hang(4, M.W / 2 - aw * 2.4, M.W / 2 + aw * 2.4), a = new Vat(thu(k), X[i], by + 1.5 * u - aw * .52, aw, aw * 1.2); a.e.style.zIndex = 2; return a; });
  /* đàn: thanh đứng khi màn ngang, thanh nằm khi màn dọc */
  const vu = M.L ? { w: Math.min(M.W * .9, 170 * u), h: M.H - by - 7 * u } : { w: M.W * .92, h: M.H - by - 11 * u }, cy = by + (M.L ? 4.5 : 6) * u + vu.h / 2;
  const khung = new Vat(`<svg viewBox="0 0 ${vu.w} ${vu.h}">${M.L ? p(`M0 ${vu.h * .14}L${vu.w} ${vu.h * .26}V${vu.h * .36}L0 ${vu.h * .26}ZM0 ${vu.h * .76}L${vu.w} ${vu.h * .64}V${vu.h * .74}L0 ${vu.h * .88}Z`, '#8A5A2B') : p(`M${vu.w * .14} 0L${vu.w * .24} 0L${vu.w * .34} ${vu.h}H${vu.w * .26}ZM${vu.w * .86} 0H${vu.w * .76}L${vu.w * .66} ${vu.h}H${vu.w * .74}Z`, '#8A5A2B')}</svg>`, M.W / 2, cy, vu.w, vu.h); khung.e.style.zIndex = 5;
  const th = NOT.map((n, i) => {
    const f = 1 - i * .052, bw = M.L ? vu.w / 8 * .88 : vu.w * f, bh = M.L ? vu.h * f : vu.h / 8 * .87, x = M.L ? M.W / 2 - vu.w / 2 + vu.w * (i + .5) / 8 : M.W / 2, y = M.L ? cy : cy - vu.h / 2 + vu.h * (i + .5) / 8, r = Math.min(bw, bh) * .3;
    const v = new Vat(`<svg viewBox="0 0 ${bw} ${bh}"><rect width="${bw}" height="${bh}" rx="${r}" fill="${MD[i]}"/><path d="${M.L ? `M${bw * .74} 0H${bw - r}Q${bw} 0 ${bw} ${r}V${bh - r}Q${bw} ${bh} ${bw - r} ${bh}H${bw * .74}Z` : `M0 ${bh * .72}H${bw}V${bh - r}Q${bw} ${bh} ${bw - r} ${bh}H${r}Q0 ${bh} 0 ${bh - r}Z`}" fill="#40204a" opacity=".14"/><rect x="${r * .45}" y="${r * .4}" width="${M.L ? bw * .26 : bw - r * .9}" height="${M.L ? bh - r * .8 : bh * .26}" rx="${Math.min(bw, bh) * .13}" fill="#fff" opacity=".34"/>${(M.L ? [[bw / 2, bh * .14], [bw / 2, bh * .86]] : [[bw * .1, bh / 2], [bw * .9, bh / 2]]).map(a => el(...a, u * 1.5, u * 1.5, '#fff', 'opacity=".9"')).join('')}</svg>`, x, y, bw, bh, 'phim'); v.e.style.zIndex = 6; v.e.dataset.i = i; v.e.style.pointerEvents = 'auto'; return v;
  });
  const sao = new Vat(vat('sao'), -99, -99, 13 * u); sao.i.classList.add('sang'); sao.e.style.zIndex = 9;
  let bai = BAI[s.i % 2], xg = false;
  const chi = () => { const v = th[bai[s.j]]; if (!v) return; sao.toi(M.L ? { x: v.x, y: v.y - v.h * .1 } : { x: v.x + (s.j % 2 ? -8 : 8) * u, y: v.y }, 200); th.forEach(q => q.i.classList.toggle('sang2', q === v)); };
  const danh = i => {
    AM.mo(); AM.go(NOT[i], 0, .75); th[i].i.animate([{ transform: 'none' }, { transform: M.L ? 'translateY(2.5%) scale(.96)' : 'scale(.97,.9)' }, { transform: 'none' }], 190); const a = ban[i >> 1]; a.dien('nay').mat('cuoi'); clearTimeout(a.q); a.q = setTimeout(() => a.mat(''), 520);
    const n = document.createElement('div'); n.style.cssText = `position:absolute;left:${a.x + rnd(-5, 5) * u}px;top:${a.y - a.h * .45}px;width:${8 * u}px;height:${8 * u}px;z-index:20;pointer-events:none`; n.innerHTML = `<svg viewBox="0 0 40 40">${el(12, 32, 8, 6, MD[i])}<path d="M19 32V6Q30 8 32 18" fill="none" stroke="${MD[i]}" stroke-width="5" stroke-linecap="round"/></svg>`; san.append(n); n.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${rnd(-8, 8) * u}px,${-15 * u}px) rotate(${rnd(-25, 25)}deg)`, opacity: 0 }], 900).onfinish = () => n.remove();
    if (!xg && i === bai[s.j]) { s.j++; if (s.j < bai.length) chi(); else het(); } goiy();
  };
  const het = async () => { xg = true; goiy(null); sao.toi({ s: 0 }, 200); s.i++; s.j = 0; await wait(500); if (!c.ok()) return; AM.fx('xong'); ban.forEach(a => a.mat('cuoi').dien('mua', 0)); phao(M.W / 2, M.H * .4, 60, 75); AM.noi('dan2'); await wait(2800); if (!c.ok()) return; if (s.i >= 2) return c.xong(); ban.forEach(a => { a.mat(''); a.i.classList.remove('mua'); }); bai = BAI[s.i % 2]; sao.dat({ s: 1 }); xg = false; chi(); goiy(gy); };
  const gy = () => [{ x: sao.x, y: sao.y }], cu = {};
  const tim = ev => { const e = document.elementFromPoint(ev.clientX, ev.clientY), q = e && e.closest('.phim'); return q ? +q.dataset.i : -1; };
  const g = document.createElement('div'); th.forEach(v => { v.e.style.touchAction = 'none'; v.e.addEventListener('pointerdown', ev => { ev.preventDefault(); try { v.e.releasePointerCapture(ev.pointerId); } catch (_) {} const i = +v.e.dataset.i; cu[ev.pointerId] = i; danh(i); }); });
  const mv = ev => { if (!(ev.pointerId in cu)) return; const i = tim(ev); if (i !== cu[ev.pointerId]) { cu[ev.pointerId] = i; if (i >= 0) danh(i); } }, up = ev => { delete cu[ev.pointerId]; };
  window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up); c.don.push(() => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); });
  ban.forEach(a => cham(a, () => { a.dien('nay'); AM.fx('boing'); }));
  chi(); goiy(gy); if (c.dau) { c.dau = false; await AM.noi('i_dan'); if (c.ok()) AM.noi('dan1'); }
};

/* ===== 8. TÔ MÀU: vùng có data-r là vùng tô được ===== */
const R = (d, f = '') => `<path data-r d="${d}" fill="#fff" ${f}/>`, C = (x, y, r, b = r) => R(`M${x - r} ${y}a${r} ${b} 0 1 0 ${2 * r} 0a${r} ${b} 0 1 0 ${-2 * r} 0Z`), N = d => `<path class="net" d="${d}"/>`, mat2 = (x1, x2, y, r = 7) => [x1, x2].map(x => el(x, y, r, r * 1.15, '', 'class="dac"') + el(x + r * .3, y - r * .4, r * .34, r * .34, '#fff', 'pointer-events="none"')).join('');
const TR = [
  R('M206 150C246 96 286 92 288 112C290 134 262 140 262 150C262 160 290 168 288 190C284 208 246 204 206 150Z') + R('M118 78C126 34 172 30 184 48C188 66 172 74 170 92Z') + R('M24 152C44 72 168 58 220 150C166 240 46 232 24 152Z') + R('M118 84C134 118 134 184 116 220C140 220 160 212 178 200C188 166 188 132 176 102C160 90 140 84 118 84Z') + R('M96 168C118 156 134 178 118 196C98 206 82 182 96 168Z') + mat2(66, 66, 138, 9) + N('M34 172Q50 184 64 174') + C(30, 60, 12) + C(54, 32, 9),
  R('M212 52V28H242V84L212 60Z') + R('M150 26L282 132H18Z') + R('M44 132H256V262H44Z') + R('M122 262V184Q122 164 150 164Q178 164 178 184V262Z') + R('M62 160H104V204H62Z') + R('M196 160H238V204H196Z') + C(150, 92, 19) + N('M83 160V204M62 182H104M217 160V204M196 182H238') + el(167, 218, 4, 4, '', 'class="dac"') + R('M8 262H292V284H8Z'),
  R('M144 128C108 30 22 24 18 76C14 128 72 152 144 144Z') + R('M156 128C192 30 278 24 282 76C286 128 228 152 156 144Z') + R('M144 150C76 146 44 184 62 222C84 262 136 220 146 160Z') + R('M156 150C224 146 256 184 238 222C216 262 164 220 154 160Z') + C(70, 88, 21) + C(230, 88, 21) + C(94, 200, 15) + C(206, 200, 15) + R('M150 104C166 104 168 130 167 160C166 208 158 236 150 236C142 236 134 208 133 160C132 130 134 104 150 104Z') + C(150, 92, 22) + mat2(142, 158, 90, 4.5) + N('M144 100Q150 105 156 100M142 72Q136 44 118 42M158 72Q164 44 182 42'),
  R('M70 128L98 74Q104 64 116 64H188Q200 64 206 74L232 128Z') + R('M96 122L114 84H144V122Z') + R('M156 84H188L206 122H156Z') + R('M28 128H254Q276 130 276 156V188Q276 202 262 202H34Q18 202 18 186V146Q18 128 28 128Z') + R('M18 166H276V188Q276 202 262 202H34Q18 202 18 186Z') + C(84, 206, 35) + C(214, 206, 35) + C(84, 206, 15) + C(214, 206, 15) + C(262, 148, 10) + N('M150 128V164M166 146H182') + C(52, 44, 25),
  R('M136 148H164V280H136Z') + R('M160 236C190 200 232 208 244 222C232 256 186 264 160 250Z') + R('M140 256C110 220 68 228 56 242C68 276 114 284 140 268Z') + [0, 60, 120, 180, 240, 300].map(a => R('M150 88C118 66 122 14 150 12C178 14 182 66 150 88Z', `transform="rotate(${a} 150 104)"`)).join('') + C(150, 104, 33) + mat2(139, 161, 100, 5) + N('M138 112Q150 124 162 112'),
  R('M22 262H278V282H22Z') + R('M44 176H256V262H44Z') + R('M78 106H222V176H78Z') + R('M44 176H256V194Q242 216 226 198Q212 216 198 198Q182 216 168 198Q150 216 134 198Q118 216 102 198Q88 216 74 198Q58 216 44 194Z') + R('M78 106H222V120Q208 142 194 124Q180 142 166 124Q150 142 134 124Q120 142 106 124Q92 142 78 120Z') + R('M142 58H158V106H142Z') + R('M150 14Q170 38 150 56Q130 38 150 14Z') + C(108, 96, 12) + C(192, 96, 12) + C(80, 236, 11) + C(150, 236, 11) + C(220, 236, 11),
  R('M150 12C196 46 204 108 196 178H104C96 108 104 46 150 12Z') + R('M150 12C176 30 188 56 194 84H106C112 56 124 30 150 12Z') + C(150, 122, 25) + C(150, 122, 14) + R('M104 130C72 146 62 180 64 214L106 186Z') + R('M196 130C228 146 238 180 236 214L194 186Z') + R('M112 178H188V200H112Z') + R('M122 200H178C180 236 164 252 150 284C136 252 120 236 122 200Z') + R('M136 200H164C164 222 156 234 150 250C144 234 136 222 136 200Z') + C(44, 66, 13) + C(258, 58, 17) + C(254, 256, 11),
  R('M88 150H212L156 288Q150 296 144 288Z') + R('M82 134H218Q230 134 230 146Q230 160 216 160H84Q70 160 70 146Q70 134 82 134Z') + R('M80 134C52 122 60 78 98 82C130 84 130 134 104 134Z') + R('M220 134C248 122 240 78 202 82C170 84 170 134 196 134Z') + R('M100 134C92 92 102 48 150 48C198 48 208 92 200 134Z') + C(150, 32, 17) + N('M108 200L176 240M196 192L130 254M150 160L190 206M150 160L98 176') + mat2(134, 166, 98, 6) + N('M140 112Q150 122 160 112')
];
const BUTCHI = m => `<div class="somau" style="--m:${m}"></div>`;
T.mau = async c => {
  const s = c.st, u = M.u; if (!s.v) { s.v = tron(TR.map((_, i) => i)); s.i = 0; s.to = {}; s.m = 'do'; }
  san.style.background = 'linear-gradient(160deg,#8EDCF2,#7FA4F2)';
  nen(`<div style="inset:0"><svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice">${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i % 8) * 140 + (Math.floor(i / 8) % 2) * 70}" cy="${Math.floor(i / 8) * 140 + 20}" r="20" fill="#fff" opacity=".09"/>`).join('')}</svg></div>`);
  const ms = Object.keys(MAU), cx = M.L ? Math.min(M.W * .43, M.W - 26 * u - M.H * .5) : M.W / 2, z = M.L ? Math.min(M.H * .93, M.W * .66) : M.W * .92, cy = M.L ? M.H / 2 : Math.max(18 * u + z / 2, M.H * .43);
  const giay = new Vat('', cx, cy, z); giay.e.style.pointerEvents = 'auto';
  const pz = M.L ? Math.min(M.H / 4.3, (M.W - cx - z / 2) / 2.25, 24 * u) : Math.min(M.W / 4.5, (M.H - cy - z / 2) / 2.2, 24 * u);
  const vtri = i => M.L ? { x: (cx + z / 2 + M.W) / 2 + (i % 2 ? .55 : -.55) * pz, y: M.H / 2 + (Math.floor(i / 2) - 1.5) * pz * 1.03 } : { x: M.W / 2 + (i % 4 - 1.5) * pz * 1.08, y: (cy + z / 2 + M.H) / 2 + (i < 4 ? -.53 : .53) * pz };
  const chon = k => { s.m = k; bs.forEach((b, i) => { b.toi({ s: ms[i] === k ? 1.14 : .84 }, 200, 'nay'); }); };
  const bs = ms.map((k, i) => { const q = vtri(i), b = new Vat(BUTCHI(MAU[k]), q.x, q.y, pz); cham(b, () => { chon(k); AM.fx('cham'); AM.noi('m_' + k); b.dien('nay'); }); /* kéo màu thả vào tranh cũng tô được */
    b.e.addEventListener('pointerdown', () => { window.addEventListener('pointerup', ev => { const e = document.elementFromPoint(ev.clientX, ev.clientY), r = e && e.closest('[data-r]'); if (!r || !c.ok()) return; chon(k); r.dispatchEvent(new PointerEvent('pointerdown', { clientX: ev.clientX, clientY: ev.clientY, cancelable: true })); }, { once: true }); });
    return b; }); chon(s.m);
  let xg = false;
  /* tìm một điểm của vùng không bị vùng khác che */
  const ho = e => { const r = e.getBoundingClientRect(); for (const n of [2, 6, 12]) for (let i = 1; i < n; i++) for (let j = 1; j < n; j++) { const x = r.left + r.width * i / n, y = r.top + r.height * j / n; if (document.elementFromPoint(x, y) === e) return { x, y }; } };
  const ve = () => {
    xg = false; giay.i.innerHTML = `<svg class="tranh" viewBox="-14 -14 328 328">${p('M-12 -4Q-12 -12 -4 -12H304Q312 -12 312 -4V304Q312 312 304 312H-4Q-12 312 -12 304Z', '#FFFDF6')}${st('M-4 -4H304V304H-4Z', '#D9BE8C', .9, 2.6)}${TR[s.v[s.i]]}</svg>`;
    const vs = [...giay.i.querySelectorAll('[data-r]')]; vs.forEach((e, i) => { if (s.to[i]) e.setAttribute('fill', MAU[s.to[i]]); e.addEventListener('pointerdown', ev => { ev.preventDefault(); if (xg) return; goiy(); s.to[i] = s.m; e.setAttribute('fill', MAU[s.m]); AM.fx('to'); phao(ev.clientX, ev.clientY, 5, 9); if (vs.every((_, j) => s.to[j])) het(); }); });
    /* chạm lệch một chút thì tô vùng gần nhất */
    giay.i.firstChild.onpointerdown = ev => { if (ev.target.closest('[data-r]')) return; for (let r = 1; r < 6; r++) for (let a = 0; a < 6.2; a += .52) { const e = document.elementFromPoint(ev.clientX + Math.cos(a) * r * u, ev.clientY + Math.sin(a) * r * u), i = vs.indexOf(e); if (i >= 0) return e.dispatchEvent(new PointerEvent('pointerdown', { clientX: ev.clientX, clientY: ev.clientY, cancelable: true })); } };
    goiy(() => { const e = vs.find((_, j) => !s.to[j]), q = e && ho(e); return q && [bs[ms.indexOf(s.m)], q]; });
  };
  const het = async () => { xg = true; goiy(null); await wait(700); if (!c.ok()) return; AM.fx('xong'); giay.dien('nay'); phao(cx, cy, 60, 70); AM.noi('dep'); await wait(2600); if (!c.ok()) return; s.i++; s.to = {}; if (s.i % 2 === 0) return c.xong(); await giay.toi({ x: -z }, 400, 'vao'); if (!c.ok()) return; ve(); giay.dat({ x: M.W + z }); giay.toi({ x: cx }, 500); };
  if (s.i >= s.v.length) s.i = 0; ve(); if (c.dau) { AM.noi('i_mau'); c.dau = false; }
};
T.TR = TR; T.BUTCHI = BUTCHI; T.DAU = DAU; T.MD = MD;
})();
