/* Cho ăn: hơn 70 món, món nào cũng ăn được và mỗi loại một phản ứng; xen kẽ xay sinh tố, thổi nến, đánh răng */
(() => {
const { $, M, Vat, keo, cham, goiy, phao, cach, wait, tron, ri, rnd, hang, san } = K, { thu, dau, vat, can, st, p, el, MIENG, taiAnh } = HINH, T = TRO, { nen, dat } = T;
/* quy đổi tọa độ trong hình thú (khung -20 -44 240 288) ra màn hình */
const diem = (a, x, y) => ({ x: a.x - a.w / 2 + (x + 20) / 240 * a.w, y: a.y - a.h / 2 + (y + 44) / 288 * a.h });
const nhin = (a, o) => { const e = a.i.querySelector('.ey'); if (!e) return; if (!o) { e.style.translate = ''; return; } const m = diem(a, 100, 80), d = Math.hypot(o.x - m.x, o.y - m.y) || 1; e.style.translate = `${(o.x - m.x) / d * 5}px ${(o.y - m.y) / d * 5}px`; };
/* thanh tiến độ: đầu bạn thú và các chấm */
const cham0 = (n, hinh) => { const d = document.createElement('div'); d.className = 'kinh chamtd'; d.innerHTML = `<div>${hinh}</div>` + '<i></i>'.repeat(n); san.append(d); return Object.assign(k => [...d.querySelectorAll('i')].forEach((e, i) => e.classList.toggle('co', i < k)), { d }); };
T.diem = diem; T.nhin = nhin; T.cham0 = cham0;

const S = s => s.split(' '), MON = {
  trai: S('tao chuoi nho dau dua cam thom xoai dao cherry le kiwi duadua chanh bo vietquat'),
  rau: S('carot bap bongcai cachua dualeo ot la khoaitay khoailang dauha catim'),
  chinh: S('pho com banhmi trung optrung canh miy tomchien hacao duiga pizza hamburger xucxich comnam khoaichien xienque phomai'),
  ngot: S('kemly dabao donut banhquy banhlat cupcake socola keo keomut flan pancake banhtrungthu bapno mat'),
  uong: S('sua nuocep traSua')
};
T.MON = MON;
const NHOM = {}; for (const k in MON) MON[k].forEach(f => NHOM[f] = k);
/* phản ứng riêng của từng loại món */
const PU = f => f === 'ot' ? 'cay' : f === 'chanh' ? 'chua' : S('kemly dabao flan').includes(f) ? 'lanh' : S('pho canh miy').includes(f) ? 'hup' : f === 'bapno' ? 'no' : NHOM[f] === 'ngot' ? 'ngot' : NHOM[f] === 'uong' ? 'uong' : '';
const MAUXAY = { tao: '#FF8A80', chuoi: '#FFE27A', nho: '#A77BE8', dau: '#FF7F9E', dua: '#FF6F7D', cam: '#FFB13D', thom: '#FFD84A', xoai: '#FFC02E', dao: '#FFB08A', cherry: '#E8405E', le: '#CFE36A', kiwi: '#9CD84A', vietquat: '#7C7CF0', bo: '#B9DC6A', carot: '#FF9A3D', cachua: '#FF6B5A' };
const LY = m => `<svg viewBox="0 0 100 130"><path d="M60 60L76 6L92 2" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M60 60L76 6L92 2" fill="none" stroke="#FF5E7E" stroke-width="5" stroke-linecap="round" stroke-dasharray="7 8"/><clipPath id="ly1"><path d="M14 32H86L78 116Q77 124 69 124H31Q23 124 22 116Z"/></clipPath><g clip-path="url(#ly1)"><rect width="100" height="130" fill="#fff" opacity=".4"/><g class="sua">${p('M-10 48Q10 40 30 48T70 48T110 48V150H-10Z', m)}${p('M-10 48Q10 40 30 48T70 48T110 48V56Q90 48 70 56T30 56T-10 56Z', '#fff', 'opacity=".55"')}</g></g><path d="M14 32H86L78 116Q77 124 69 124H31Q23 124 22 116Z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="M25 46L31 106" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"/></svg>`;
T.LY = LY;
const bayLen = (html, x, y, w, dx, dy, ms = 1000, z = 12) => { const v = new Vat(html, x, y, w); v.e.style.zIndex = z; v.dat({ s: .3 }).toi({ x: x + dx, y: y + dy, s: 1 }, ms, 'ra').then(() => v.toi({ s: 0 }, 220)).then(() => v.xoa()); return v; };
T.bayLen = bayLen;

/* nền bếp: tường, cửa sổ có đồi, kệ đồ, khăn trải bàn */
const bep = by => {
  const u = M.u, L = M.L; san.style.background = 'linear-gradient(#FFE9C9,#FFD39B)';
  const cs = (x, y, w) => dat(x, y, w, w * .96, `<svg viewBox="0 0 200 192"><defs><linearGradient id="troi1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5DB8F2"/><stop offset="1" stop-color="#D8F4FF"/></linearGradient><clipPath id="cs"><rect x="16" y="16" width="168" height="144" rx="18"/></clipPath></defs><rect x="4" y="4" width="192" height="168" rx="28" fill="#fff"/><g clip-path="url(#cs)"><rect width="200" height="184" fill="url(#troi1)"/><image href="img/mattroi.webp" x="118" y="22" width="52" height="52"/><image href="img/may.webp" x="24" y="26" width="56" height="56"/>${el(60, 176, 96, 60, '#9ADF8F')}${el(166, 182, 92, 56, '#6CC777')}<image href="img/cayxanh.webp" x="30" y="84" width="54" height="54"/></g><path d="M100 14V162" stroke="#fff" stroke-width="9"/>${p('M-6 162H206V174Q206 184 196 184H4Q-6 184 -6 174Z', '#FFB45E')}${p('M10 10H94Q88 72 20 82Q8 50 10 10Z', '#FF7F6E')}${p('M190 10H106Q112 72 180 82Q192 50 190 10Z', '#FF7F6E')}${p('M10 10H94Q92 34 60 52Q30 30 10 10ZM190 10H106Q108 34 140 52Q170 30 190 10Z', '#fff', 'opacity=".22"')}<image href="img/huongduong.webp" x="20" y="126" width="44" height="44"/><image href="img/hoa.webp" x="140" y="128" width="42" height="42"/></svg>`);
  const ke = (x, y, w, ks) => dat(x, y, w, w * .1, `<div style="position:absolute;inset:0;border-radius:99px;background:linear-gradient(#D99A5B,#B06F35);box-shadow:0 ${u}px ${2 * u}px rgba(90,50,20,.25)"></div>`) + ks.map((k, i) => dat(x + (i - (ks.length - 1) / 2) * w / ks.length * .96, y - w / ks.length * .43 - w * .03, w / ks.length * .86, w / ks.length * .86, vat(k))).join('');
  nen(`<div style="left:0;right:0;top:0;height:${by}px"><svg viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice">${Array.from({ length: 13 }, (_, i) => p(`M${i * 80} 0h40v500h-40Z`, '#fff', 'opacity=".22"')).join('')}</svg></div>` +
    (L ? cs(M.W * .15, by * .55, 42 * u) + ke(M.W * .85, by * .42, 42 * u, ['chaucay', 'mat', 'sach']) + ke(M.W * .86, by * .82, 38 * u, ['tao', 'dongho', 'guong']) : cs(M.W * .76, 40 * u, 42 * u) + ke(M.W * .24, 48 * u, 40 * u, ['chaucay', 'mat', 'dongho'])));
  const ban = nen(`<div style="left:0;right:0;top:${by}px;bottom:0;background:linear-gradient(#FF8D73,#E4573F)"></div><div style="left:0;right:0;top:${by}px;bottom:0;opacity:.17;background:repeating-linear-gradient(90deg,#fff 0 ${6 * u}px,transparent 0 ${12 * u}px),repeating-linear-gradient(#fff 0 ${6 * u}px,transparent 0 ${12 * u}px)"></div><div style="left:0;right:0;top:${by - u}px;height:${3 * u}px;background:linear-gradient(#FFE3D6,#FFB79E);box-shadow:0 ${u}px ${2 * u}px rgba(120,30,10,.2)"></div>`); ban.style.zIndex = 5;
};

T.an = async c => {
  const s = c.st, u = M.u; if (!s.ds) { const buoc = tron(['xay', 'nen', 'danh']); s.ds = tron(['be', ...T.moi('b_an', HINH.THU.filter(k => k !== 'be'), 2)]).map((k, i) => ({ k, sau: buoc[i] })); s.i = 0; s.qua = []; }
  taiAnh([...Object.values(MON).flat(), 'banhkem', 'banchai']);
  const by = M.H * (M.L ? .62 : .6), cao = (M.L ? 78 : 88) * u; bep(by);
  const kh = Math.min(M.H - by - 6 * u, M.L ? 34 * u : 58 * u), kw = Math.min(M.W * .95, M.L ? 150 * u : 95 * u), ky = by + (M.H - by) / 2 + u, kay = document.createElement('div');
  kay.className = 'kinh'; kay.style.cssText = `position:absolute;z-index:6;left:${(M.W - kw) / 2}px;top:${ky - kh / 2}px;width:${kw}px;height:${kh}px;border-radius:${8 * u}px;pointer-events:none`; san.append(kay);
  /* chọn món theo nhóm, tránh món vừa gặp */
  const lay = (nh, tranh = []) => { const ks = (nh ? MON[nh] : Object.values(MON).flat()).filter(f => !tranh.includes(f)), moi = ks.filter(f => !s.qua.includes(f)), f = (moi.length ? moi : ks)[ri((moi.length ? moi : ks).length)]; return f; };
  const nho = f => { s.qua.push(f); if (s.qua.length > 45) s.qua.shift(); };

  for (; s.i < s.ds.length; s.i++) {
    const { k, sau } = s.ds[s.i], a = new Vat(thu(k), M.W / 2, M.H + cao, cao * .833, cao); a.e.style.zIndex = 3; a.toi({ y: by - cao * .32 }, 600, 'nay'); AM.fx('boing');
    const nhom = [...tron(['trai', 'rau', 'chinh', 'chinh', 'ngot', 'uong']).filter((x, i, ds) => ds.indexOf(x) === i).slice(0, 3)], td = cham0(nhom.length + 1, dau(k)); td(0);
    const mieng = () => diem(a, 100, MIENG[k]); let buoc = 0; const bw = (M.L ? 30 : 32) * u;
    const mong = new Vat('', M.L ? a.x + cao * .62 : M.W - bw * .56, M.L ? by - 46 * u : Math.max(19 * u + bw * .5, by - cao * 1.0), bw); mong.i.classList.add('lo'); mong.e.style.zIndex = 4;
    const nghi = h => { mong.i.innerHTML = `<div class="kinh mong"></div><div class="kinh mong n1"></div><div class="kinh mong n2"></div><div style="position:absolute;inset:15%">${h}</div>`; mong.dat({ s: 0 }).toi({ s: 1 }, 420, 'nay'); };
    if (c.dau) { AM.noi('i_an3'); c.dau = false; } await wait(550); if (!c.ok()) return;

    /* khay món: ăn món nào cũng được, đúng món bạn thèm thì được thêm một chấm */
    const n = M.L ? 5 : 6, cot = M.L ? 5 : 3, hg = n / cot, fs = Math.min(kw / cot * .84, kh / hg * .88, 31 * u), X = hang(cot, (M.W - kw * .97) / 2, (M.W + kw * .97) / 2), Y = hang(hg, ky - kh * .48, ky + kh * .48), o = i => ({ x: X[i % cot], y: Y[Math.floor(i / cot)] });
    const khay = []; let them = null, bigan = false, xongMon = null;
    const phanUng = async (f, m) => {
      const q = PU(f), len = (h, sl, w, z) => { for (let j = 0; j < sl; j++) setTimeout(() => c.ok() && bayLen(h, m.x + rnd(-14, 14) * u, m.y - 6 * u, w * u, rnd(-10, 10) * u, -rnd(24, 40) * u, 900, z), j * 90); };
      if (q === 'cay') { AM.noi('cay'); a.i.classList.add('nongmat'); a.mat('ha').dien('run', 1500); for (let j = 0; j < 9; j++) { bayLen(vat('lua'), m.x, m.y, 15 * u, rnd(-26, 26) * u, rnd(6, 24) * u, 480); AM.fx('vut'); await wait(120); if (!c.ok()) return; } a.i.classList.remove('nongmat'); len(vat('giot'), 4, 8); await wait(400); }
      else if (q === 'chua') { AM.noi('chua'); a.mat('nham').dien('run', 1300); await wait(1300); }
      else if (q === 'lanh') { AM.noi('lanh'); a.mat('nham').dien('run', 1300); len(vat('dahat'), 5, 9); AM.fx('lapp'); await wait(1300); }
      else if (q === 'no') { a.mat('cuoi'); for (let j = 0; j < 9; j++) { bayLen(el2('#FFF6D8'), m.x, m.y - 10 * u, 8 * u, rnd(-34, 34) * u, -rnd(10, 44) * u, 700); AM.fx('pop'); await wait(80); if (!c.ok()) return; } AM.noi('yum' + (1 + ri(4))); await wait(700); }
      else { a.mat('cuoi').dien(q === 'ngot' ? 'mua' : 'nay', 1100); len(vat(q === 'ngot' ? 'tim' : 'sao', q === 'ngot' ? 'hong' : ''), q === 'ngot' ? 6 : 3, 10); AM.noi('yum' + (1 + ri(4))); await wait(1100); }
    };
    const el2 = m => `<svg viewBox="0 0 60 60">${el(22, 30, 16, 15, m)}${el(38, 24, 15, 14, '#fff')}${el(36, 40, 14, 13, m)}${el(24, 42, 6, 5, '#F2C75C')}</svg>`;
    const dut = async v => {
      if (bigan || v.khoa) return; bigan = v.khoa = true; goiy(null); nhin(a); const f = v.f, la = f === them, i = v.o; v.e.style.zIndex = 9; nho(f); const m = mieng();
      if (NHOM[f] === 'uong') { const w = v.w; await v.toi({ x: m.x + w * .2, y: m.y + w * .42, s: .95, r: -14 }, 260); a.mat('ha'); AM.fx('uong'); for (let j = 0; j < 4; j++) { a.dien('nhai', 260); v.toi({ s: .95 - j * .06 }, 200); await wait(320); if (!c.ok()) return; } await v.toi({ s: 0 }, 200); v.xoa(); }
      else for (let j = 1; j <= 3; j++) {
        a.mat('ha'); await v.toi({ x: m.x, y: m.y + (3 - j) * 2 * u + 3 * u, s: .74 }, 150); if (!c.ok()) return; AM.fx(PU(f) === 'hup' ? 'uc' : 'nhai'); if (j < 3) v.i.innerHTML = can(f, j); else v.xoa(); phao(m.x, m.y + 2 * u, 6, 12); a.mat('').dien('nhai', 460); if (j < 3) v.toi({ y: m.y + 14 * u }, 180); await wait(330); if (!c.ok()) return;
      }
      await phanUng(f, m); if (!c.ok()) return; a.mat('');
      khay[i] = null; if (la) { td(++buoc); AM.fx('dung'); phao(mong.x, mong.y, 18, 26); await mong.toi({ s: 0 }, 200); bigan = false; return xongMon(); }
      dat1(i); bigan = false; goiy(gi);
    };
    const dat1 = (i, f = lay('', [...khay.filter(Boolean).map(q => q.f), them, 'ot'].concat(Math.random() < .25 ? [] : ['chanh']))) => { const h = o(i), v = new Vat(vat(f), h.x, h.y, fs); v.f = f; v.o = i; v.e.style.zIndex = 8; khay[i] = v; v.dat({ s: 0 }).toi({ s: 1 }, 320, 'nay', i * 50);
      keo(v, { di: () => { nhin(a, v); if (!bigan) a.mat(cach(v, mieng()) < cao * .6 ? 'ha' : ''); }, nhap: () => { v.toi(o(v.o), 200); dut(v); }, tha: () => { nhin(a); if (!bigan) a.mat(''); if (!bigan && cach(v, mieng()) < cao * .62) dut(v); else v.toi(o(v.o), 350); } }); return v; };
    const gi = () => { const v = khay.find(q => q && q.f === them); return bigan || !v ? null : [v, mieng()]; };
    for (let g = 0; g < nhom.length; g++) {
      them = lay(nhom[g], khay.filter(Boolean).map(q => q.f)); nghi(vat(them)); AM.noi('x_' + them);
      const vt = khay.findIndex(q => !q), cho = vt >= 0 ? vt : ri(n); if (vt < 0 && khay[cho]) khay[cho].xoa();
      const vtr = g ? cho : ri(n); dat1(vtr, them); for (let i = 0; i < n; i++) if (!khay[i]) dat1(i, i === (vtr + 2) % n && g === 1 ? 'ot' : undefined);
      await new Promise(r => { xongMon = r; goiy(gi); }); if (!c.ok()) return;
    }
    khay.forEach(v => v && v.toi({ s: 0 }, 220).then(() => v.xoa())); goiy(null); await wait(250); if (!c.ok()) return;

    if (sau === 'xay') await xay(c, a, k, { nghi, kh, kw, ky, cao, mieng, lay }); else if (sau === 'nen') await thoi(c, a, { nghi, kh, ky, cao, by }); else await danh(c, a, { nghi, kh, ky, cao, mieng });
    if (!c.ok()) return; goiy(null); td(++buoc); mong.toi({ s: 0 }, 250); a.mat('cuoi').dien('mua', 0); AM.fx('xong'); phao(a.x, a.y - cao * .25, 50, 62);
    for (let j = 0; j < 7; j++) setTimeout(() => c.ok() && bayLen(vat('tim', S('do vang xanh la hong tim')[j % 6]), a.x + rnd(-24, 24) * u, a.y - cao * .1, 11 * u, 0, -rnd(24, 42) * u, 1100), j * 130);
    await AM.noi('no3'); await wait(1000); if (!c.ok()) return; mong.xoa(); td.d.remove(); a.i.classList.remove('mua'); a.mat(''); await a.toi({ y: M.H + cao }, 380, 'vao'); a.xoa(); if (!c.ok()) return;
  }
  c.xong();
};

/* xay sinh tố: thả ba loại quả vào máy, chạm nút cho máy quay, mời bạn uống */
async function xay(c, a, k, { nghi, kh, kw, ky, cao, mieng }) {
  const u = M.u, bh = Math.min(kh * 1.5, 56 * u), bx = M.W / 2, byy = ky + kh * .42 - bh / 2, qs = tron(Object.keys(MAUXAY)).slice(0, 4); nghi(LY('#FF9FC0').replace(/ly1/g, 'ly2')); AM.noi('xay1');
  const may = new Vat(`<svg viewBox="0 0 120 170"><defs><linearGradient id="mx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B99CFF"/><stop offset="1" stop-color="#7A4FE0"/></linearGradient><clipPath id="cx"><path d="M18 26H102L92 112H28Z"/></clipPath></defs><g clip-path="url(#cx)"><rect width="120" height="120" fill="#fff" opacity=".5"/><rect class="nuocxay" x="0" y="26" width="120" height="90" fill="#FF9FC0"/></g><g class="traixay"></g><path d="M18 26H102L92 112H28Z" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><path d="M29 38L36 98" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".9"/><rect x="12" y="14" width="96" height="15" rx="7.5" fill="#7A4FE0"/><rect x="46" y="3" width="28" height="14" rx="7" fill="#B99CFF"/>${p('M26 112H94L104 158Q105 166 97 166H23Q15 166 16 158Z', 'url(#mx)')}<g class="nutxay"><circle cx="60" cy="140" r="17" fill="#fff"/><circle cx="60" cy="140" r="13" fill="#FF5E7E"/><circle cx="56" cy="135" r="4" fill="#fff" opacity=".8"/></g></svg>`.replace(/\.500/g, '.5'), bx, byy, bh * .706, bh); may.e.style.zIndex = 9; may.dat({ s: 0 }).toi({ s: 1 }, 400, 'nay');
  const nx = may.i.querySelector('.nuocxay'); nx.style.cssText = 'transform:translateY(90px);transition:transform .5s,fill .5s'; const w = Math.min(24 * u, kh * .8), dd = M.L ? [-.36, -.21, .21, .36] : [-.36, -.36, .36, .36], mau = [];
  await new Promise(r => { let nb = 0; const vs = qs.map((f, i) => { const h = { x: bx + dd[i] * kw, y: M.L ? ky : ky + (i % 2 ? .24 : -.24) * kh }, v = new Vat(vat(f), h.x, h.y, w); v.e.style.zIndex = 10; v.dat({ s: 0 }).toi({ s: 1 }, 320, 'nay', i * 80);
      const vao = async () => { if (nb >= 3) return v.toi(h, 300); v.khoa = true; nb++; const t = may; await v.toi({ x: t.x, y: t.y - bh * .52, s: .8 }, 240); if (!c.ok()) return; await v.toi({ y: t.y - bh * .06 - mau.length * 2.4 * u, x: t.x + [-.12, .13, 0][mau.length] * bh, s: .62, r: rnd(-40, 40) }, 220, 'vao'); mau.push(MAUXAY[f]); AM.fx('tha'); may.dien('nay'); if (mau.length === 3) { goiy(null); vs.filter(q => !q.khoa).forEach(q => q.toi({ s: 0 }, 200).then(() => q.xoa())); s3 = vs.filter(q => q.khoa); r(); } };
      keo(v, { nhap: vao, tha: () => cach(v, may) < bh * .75 ? vao() : v.toi(h, 320) }); return v; }); let s3; r.vs = vs; may.vs = vs; goiy(() => { const v = vs.find(q => !q.khoa); return v && nb < 3 && [v, { x: may.x, y: may.y - bh * .3 }]; }); });
  if (!c.ok()) return; AM.noi('xay2'); may.i.querySelector('.nutxay').classList.add('nhapnhay');
  await new Promise(r => { cham(may, () => { if (may.khoa) return; may.khoa = true; r(); }); goiy(() => [{ x: may.x, y: may.y + bh * .32 }]); });
  if (!c.ok()) return; goiy(null); may.i.querySelector('.nutxay').classList.remove('nhapnhay'); const tr = may.vs.filter(q => q.e.isConnected && q.khoa); a.mat('cuoi'); may.dien('rung', 0); nx.style.fill = mau[0];
  for (let i = 0; i < 12; i++) { AM.fx('may'); tr.forEach((q, j) => q.toi({ x: may.x + Math.sin(i * 2 + j * 2) * bh * .16, y: may.y + rnd(-.16, .06) * bh, s: Math.max(0, .6 - i * .055), r: i * 70 }, 130, 'deu')); nx.style.transform = `translateY(${90 - i * 5.5}px)`; nx.style.fill = mau[i % 3]; await wait(140); if (!c.ok()) return; } may.i.classList.remove('rung'); tr.forEach(q => q.xoa()); const m0 = mau[ri(3)]; nx.style.fill = m0; AM.fx('dung');
  await wait(350); if (!c.ok()) return; may.toi({ s: 0 }, 260).then(() => may.xoa()); const ch = Math.min(kh, 40 * u), ly = new Vat(LY(m0), bx, ky, ch * .77, ch); ly.e.style.zIndex = 10; ly.dat({ s: 0 }).toi({ s: 1 }, 400, 'nay'); AM.noi('xay3'); a.mat('');
  await new Promise(r => { const o = () => ({ x: mieng().x - ch * .3, y: mieng().y + ch * .5 }), uong = async () => { if (ly.khoa) return; ly.khoa = true; goiy(null); await ly.toi(o(), 260); AM.fx('uong'); for (let j = 1; j <= 5; j++) { if (!c.ok()) return; ly.i.querySelector('.sua').style.transform = `translateY(${j * 17}px)`; a.dien('nhai', 240); if (j === 3) AM.fx('uong'); await wait(400); } await ly.toi({ s: 0 }, 220); ly.xoa(); r(); }; keo(ly, { di: () => nhin(a, ly), nhap: uong, tha: () => { nhin(a); cach(ly, o()) < cao * .55 ? uong() : ly.toi({ x: bx, y: ky }, 320); } }); goiy(() => ly.khoa ? null : [ly, o()]); });
}
/* bánh sinh nhật: chạm từng ngọn nến để thổi tắt */
async function thoi(c, a, { nghi, ky, kh, cao, by }) {
  const u = M.u, w = Math.min(kh * 1.45, 62 * u), b = new Vat(`<svg viewBox="0 0 200 170"><defs><linearGradient id="bk1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFB3CF"/><stop offset="1" stop-color="#FF7FAE"/></linearGradient><linearGradient id="bk2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF3D9"/><stop offset="1" stop-color="#F6CE93"/></linearGradient></defs>${el(100, 156, 96, 13, '#fff')}${p('M22 96H178V146Q178 158 100 158Q22 158 22 146Z', 'url(#bk2)')}${p('M22 100Q22 84 100 84Q178 84 178 100V116Q172 130 162 116Q152 132 142 118Q132 134 120 118Q110 134 100 118Q90 134 80 118Q68 134 58 118Q48 132 38 116Q28 130 22 116Z', 'url(#bk1)')}${p('M46 60H154V96Q154 104 100 104Q46 104 46 96Z', 'url(#bk2)')}${p('M46 62Q46 48 100 48Q154 48 154 62V76Q148 88 140 77Q130 90 120 78Q110 90 100 78Q90 90 80 78Q70 90 60 77Q52 88 46 76Z', 'url(#bk1)')}${[60, 90, 120, 150, 44, 170, 104].map((x, i) => el(x, [140, 146, 144, 138, 134, 134, 92][i], 5, 5, ['#FF5E7E', '#7FD0FF', '#FFC83D', '#8FEBB0', '#C9A2FF', '#FF9A3D', '#7FD0FF'][i])).join('')}<image href="img/dau.webp" x="66" y="34" width="26" height="26"/><image href="img/dau.webp" x="108" y="34" width="26" height="26"/></svg>`, M.W / 2, ky - w * .05, w, w * .85); b.e.style.zIndex = 9; b.dat({ s: 0 }).toi({ s: 1 }, 450, 'nay'); nghi(vat('banhkem')); AM.nen(true, 'sinhnhat'); AM.noi('nen1');
  const ns = [-.2, 0, .2].map((x, i) => { const v = new Vat(`<svg viewBox="0 0 30 90"><rect x="9" y="34" width="12" height="52" rx="5" fill="${['#7FD0FF', '#FFE27A', '#8FEBB0'][i]}"/><path d="M9 50L21 42M9 66L21 58M9 80L21 72" stroke="#fff" stroke-width="4"/><g class="ngonlua"><path d="M15 2C24 14 26 22 22 29Q15 36 8 29C4 22 8 14 15 2Z" fill="#FFB12E"/><path d="M15 13C20 20 20 26 15 30C10 26 10 20 15 13Z" fill="#FFF3B0"/></g></svg>`, b.x + x * w, b.y - w * (x ? .29 : .33), w * .12, w * .36); v.e.style.zIndex = 10; v.dat({ s: 0 }).toi({ s: 1 }, 350, 'nay', 250 + i * 90); return v; });
  await new Promise(r => { let con = 3; ns.forEach(v => cham(v, () => { v.khoa = true; v.i.querySelector('.ngonlua').remove(); AM.fx('gio'); AM.go([76, 79, 84][3 - con], .1, .4); T.bayLen(`<svg viewBox="0 0 40 60"><path d="M20 58Q6 44 20 32T20 4" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/></svg>`, v.x, v.y - v.h * .4, 7 * u, rnd(-3, 3) * u, -16 * u, 900); a.mat('ha'); setTimeout(() => a.mat(''), 300); if (!--con) r(); })); goiy(() => { const v = ns.find(q => !q.khoa); return v && [{ x: v.x, y: v.y - v.h * .25 }]; }); });
  if (!c.ok()) return; goiy(null); AM.fx('vo'); AM.noi('nen2'); phao(M.W / 2, ky - w * .4, 60, 70); a.mat('cuoi').dien('mua', 1800); await wait(2000); [b, ...ns].forEach(v => v.toi({ s: 0 }, 260).then(() => v.xoa())); await wait(300); AM.nen(true, 'an');
}
/* đánh răng: miệng há, chà bàn chải qua lại cho sạch vết bẩn */
async function danh(c, a, { nghi, ky, cao, mieng }) {
  const u = M.u, m = mieng(), kho = { x: M.W / 2 + 30 * u, y: ky }; nghi(vat('banchai')); AM.noi('danh1'); a.mat('ha');
  const rang = new Vat(`<svg viewBox="0 0 160 90"><path d="M8 22Q80 6 152 22Q158 78 80 86Q2 78 8 22Z" fill="url(#g-mieng)" stroke="#fff" stroke-width="5"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${16 + i * 16.2}" y="${20 - Math.sin((i + .5) / 8 * 3.14) * 6}" width="15" height="24" rx="6" fill="#fff"/><rect x="${23 + i * 14.6}" y="${54 + Math.sin((i + .5) / 8 * 3.14) * 6}" width="13" height="17" rx="5" fill="#fff"/>`).join('')}</svg>`, m.x, m.y, cao * .42, cao * .236); rang.e.style.zIndex = 6; rang.dat({ s: 0 }).toi({ s: 1 }, 350, 'nay');
  let ban = [[-.32, -.18], [-.05, -.22], [.27, -.17], [-.18, .22], [.14, .22]].map(q => { const v = new Vat(`<svg viewBox="0 0 40 40">${p('M6 20C4 8 18 2 24 8C36 6 40 20 33 27C30 38 14 38 11 30C6 30 4 26 6 20Z', ['#7ECB5F', '#C98A55', '#F5AE12'][ri(3)])}</svg>`, m.x + q[0] * rang.w, m.y + q[1] * rang.h, 5.4 * u); v.e.style.zIndex = 7; v.m = 1; return v; });
  const bc = new Vat(vat('banchai'), kho.x, kho.y, 34 * u); bc.e.style.zIndex = 12; bc.dat({ s: 0 }).toi({ s: 1 }, 350, 'nay'); let t0 = 0;
  await new Promise(r => { const dau0 = () => ({ x: bc.x - 9 * u, y: bc.y - 9 * u }), cha = () => { const d = dau0(); if (cach(d, m) < rang.w * .62) { const t = performance.now(); if (t - t0 > 230) { t0 = t; AM.fx(ri(2) ? 'danh' : 'bot'); const f = new Vat(`<div class="bot3"></div>`, d.x + rnd(-6, 6) * u, d.y + rnd(-3, 3) * u, rnd(5, 9) * u); f.e.style.zIndex = 8; f.dat({ s: 0 }).toi({ s: 1 }, 200).then(() => wait(1300)).then(() => f.toi({ s: 0, y: f.y + 6 * u }, 400)).then(() => f.xoa()); } } ban = ban.filter(b => { if (cach(b, d) < 10 * u) { b.m -= .06; b.e.style.opacity = b.m; if (b.m < .25) { phao(b.x, b.y, 4, 8); AM.fx('pop'); b.xoa(); return false; } } return true; }); if (!ban.length && !bc.khoa) { bc.khoa = true; r(); } };
    keo(bc, { di: cha, tha: () => { cha(); if (!bc.khoa) bc.toi(kho, 350); } }); goiy(() => ban[0] && [bc, { x: ban[0].x + 9 * u, y: ban[0].y + 9 * u }]); });
  if (!c.ok()) return; goiy(null); bc.toi({ s: 0 }, 250).then(() => bc.xoa()); for (const q of [[-.3, -.2], [.25, .1]]) T.bayLen(T.LAP, m.x + q[0] * rang.w, m.y + q[1] * rang.h, 12 * u, 0, 0, 700, 14); AM.fx('lapp'); AM.noi('danh2'); await wait(1300); rang.toi({ s: 0 }, 250).then(() => rang.xoa()); a.mat('cuoi');
}
T.LAP = `<svg viewBox="0 0 40 40">${p('M20 0Q22 18 40 20Q22 22 20 40Q18 22 0 20Q18 18 20 0Z', '#fff')}</svg>`;
})();
