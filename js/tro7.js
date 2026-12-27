/* Ghép bóng: 7 khung cảnh, mỗi màn một nhóm con vật và màn nào cũng có bươm bướm; ghép đúng thì con vật sống dậy */
(() => {
const { M, Vat, keo, goiy, phao, khen, cach, wait, tron, ri, rnd, hang, san } = K, { vat, el, p, taiAnh } = HINH, T = TRO, { nen, dat } = T, S = s => s.split(' ');
const a = (k, x, y, w) => `<image href="img/${k}.webp" x="${x}" y="${y}" width="${w}" height="${w}"/>`, doi = (m1, m2) => p('M0 400C180 330 380 360 540 400C720 340 880 350 1000 390V600H0Z', m1) + p('M0 470C220 410 420 440 600 470C780 430 900 440 1000 460V600H0Z', m2);
const CANH = {
  vuon: { ks: S('ong borua sau ocsen kien rua chim soc nhim thocon ech1 vet cu hoa huongduong'), nen: ['#86D3FA', '#EAFBE4'], ve: () => doi('#9BE08A', '#63C46F') + a('cayxanh', 20, 190, 230) + a('cayxanh', 800, 210, 210) + [90, 330, 560, 760, 930].map((x, i) => a(['hoa', 'huongduong', 'hoacuc'][i % 3], x, 470 + i % 2 * 34, 62)).join('') + a('mattroi', 850, 24, 100) + a('may', 180, 30, 120) },
  bien: { ks: S('cahe ca canoc caheo cavoi bachtuoc muc cua tom rua camap haicau oc thuyen'), nen: ['#5CC8F2', '#1E7FCB'], ve: () => p('M0 40Q60 10 125 40T250 40T375 40T500 40T625 40T750 40T875 40T1000 40V0H0Z', '#CFF1FF') + p('M0 520Q250 470 520 520T1000 505V600H0Z', '#F6DDA2') + [[60, 200], [230, 330], [480, 150], [760, 300], [930, 180], [640, 90]].map(q => el(q[0], q[1], 14, 14, '#fff', 'opacity=".35"') + el(q[0] - 4, q[1] - 5, 4, 3, '#fff', 'opacity=".8"')).join('') + a('oc', 120, 500, 74) + a('sao', 820, 508, 66) },
  rung: { ks: S('hocon bao nguavan hama tegiac huou voi khicon casau ran vet nai doi tegiac'), nen: ['#A6E8C0', '#F2FBCB'], ve: () => doi('#5DBE74', '#34985A') + a('caydua', 0, 170, 270) + a('caydua', 740, 160, 290) + a('nam', 420, 480, 70) + a('hoadao', 620, 500, 54) },
  trai: { ks: S('bosua ngua lon cuu de gatrong gacon vit meocon cun thocon thienNga trungno maycay'), nen: ['#9ADCF8', '#FFF3CF'], ve: () => doi('#B9E07E', '#86C95C') + a('nha', 30, 210, 210) + a('cayxanh', 820, 220, 190) + Array.from({ length: 11 }, (_, i) => `<rect x="${i * 96 - 10}" y="440" width="20" height="80" rx="9" fill="#fff"/>`).join('') + '<rect x="0" y="456" width="1000" height="13" fill="#fff"/><rect x="0" y="488" width="1000" height="13" fill="#fff"/>' },
  than: { ks: S('khunglong cocdai kylan rong cong hongHac doi casau ran cauvong tenlua'), nen: ['#B49BF5', '#FFD3EC'], ve: () => doi('#C48BE8', '#8E63D3') + a('cauvong', 60, 60, 230) + [[380, 60], [560, 130], [760, 50], [900, 150], [480, 250]].map(q => a('sao', ...q, 46)).join('') + a('xuongrong', 860, 330, 140) },
  tuyet: { ks: S('canhcut haicau nai cu nguoituyet nonket caythong cavoi thocon khanquang'), nen: ['#8FC6F5', '#F3FBFF'], ve: () => doi('#EAF6FF', '#fff') + a('caythong', 40, 210, 210) + a('caythong', 800, 190, 230) + Array.from({ length: 22 }, (_, i) => el((i * 173) % 1000, (i * 97) % 380, 6, 6, '#fff', 'opacity=".85"')).join('') },
  pho: { ks: S('oto-do xebuyt cuuhoa maycay xedap xemay tauhoa tenlua tructhang maybay bong gaubong dieu'), nen: ['#8DD3FB', '#FFF2D8'], ve: () => a('nha', 20, 230, 190) + a('nha', 200, 270, 150) + a('nha', 790, 235, 190) + a('cayxanh', 640, 270, 150) + '<rect y="410" width="1000" height="190" fill="#6C7396"/>' + Array.from({ length: 8 }, (_, i) => `<rect x="${i * 140 + 10}" y="496" width="76" height="14" rx="7" fill="#fff" opacity=".8"/>`).join('') + '<rect y="398" width="1000" height="16" fill="#D9DEEE"/>' }
};
/* vật đã vẽ trong nền thì không đem đi ghép, để bé khỏi nhầm */
for (const q of Object.values(CANH)) { const nenVe = q.ve(); q.ks = q.ks.filter(k => !nenVe.includes(`img/${k}.webp`)); }
T.CANH = CANH;
const KEU = { cun: 't_cho', meocon: 't_meo', bosua: 't_bo', lon: 't_heo', gatrong: 't_gatrong', gacon: 't_ga', cuu: 't_cuu', de: 't_cuu', chim: 'chim', vet: 'chim', tauhoa: 'coi', oto: 'boing' };
const xoaTrung = ds => [...new Set(ds)];
T.hinh = async c => {
  const s = c.st, u = M.u; if (!s.v) {
    const ca = tron(Object.keys(CANH)).slice(0, 5), bm = tron([1, 2, 3, 4, 5, 6, 7, 8]); s.v = ca.map((k, i) => { const n = [2, 2, 3, 3, 4][i], t = tron(xoaTrung(CANH[k].ks)).slice(0, n); return { k, ds: tron([...t, 'buom' + bm[i]]) }; });
    /* màn cuối: vườn bướm, mỗi con một dáng cánh */
    s.v.push({ k: 'vuon', ds: tron(bm.slice(0, 4)).map(i => 'buom' + i), cuoi: 1 }); s.i = 0;
  }
  taiAnh(s.v.flatMap(q => q.ds).filter(k => !k.includes('-')));
  for (; s.i < s.v.length; s.i++) {
    const { k: ca, ds, cuoi } = s.v[s.i], n = ds.length, C = CANH[ca]; san.style.background = `linear-gradient(${C.nen[0]},${C.nen[1]})`; AM.nen(true, ca === 'vuon' ? 'buom' : { bien: 'tam', tuyet: 'sinhnhat' }[ca] === 'tam' ? 'tam' : 'buom');
    const lop = nen(`<div style="inset:0"><svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMax slice">${C.ve()}</svg></div>`); lop.animate([{ opacity: 0 }, { opacity: 1 }], 350);
    /* trên: bóng của con vật; dưới: khay kính đựng con vật */
    const cot = M.L ? n : n === 4 || n === 3 ? 2 : n === 5 ? 3 : n, hg = Math.ceil(n / cot), yk = M.H * (M.L ? .57 : .56), tren = M.L ? 3 * u : 17 * u, trai = M.L ? 12 * u : 2 * u, w = Math.min((M.W - trai * 2) / cot * .86, (yk - tren) / hg * .9, (M.H - yk) / hg * .82, 46 * u);
    const o = (i, tr) => { const g = Math.floor(i / cot), sl = g === hg - 1 ? n - cot * (hg - 1) : cot, r = Math.min(M.W - trai * 2, sl * w * 1.45), y0 = tr ? tren : yk + 2 * u, y1 = tr ? yk : M.H - 3 * u; return { x: M.W / 2 - r / 2 + r * (i % cot + .5) / sl, y: y0 + (y1 - y0) * (g + .5) / hg }; };
    const kay = document.createElement('div'); kay.className = 'kinh'; kay.style.cssText = `position:absolute;left:${3 * u}px;right:${3 * u}px;top:${yk + 1.5 * u}px;bottom:${2.5 * u}px;border-radius:${8 * u}px;pointer-events:none;z-index:2`; san.append(kay);
    const bo = ds.map((k, i) => { const q = o(i, 1), v = new Vat(`<div class="hao"></div><div class="sil">${vat(k)}</div>`, q.x, q.y, w); v.k = k; v.e.style.zIndex = 3; v.dat({ s: 0 }).toi({ s: 1 }, 380, 'nay', i * 90); return v; });
    if (cuoi) AM.noi('bm_cuoi'); else if (c.dau) { AM.noi('i_hinh'); c.dau = false; } let con = n, vs;
    await new Promise(r => {
      let ord; do ord = tron(ds); while (n > 1 && ord.every((k, i) => k === ds[i]));
      vs = ord.map((k, i) => {
        const h = o(i, 0), v = new Vat(vat(k), h.x, h.y, w), bm = k.startsWith('buom'); v.k = k; v.e.style.zIndex = 10; v.dat({ s: 0 }).toi({ s: .94 }, 380, 'nay', 250 + i * 90); if (bm) v.i.classList.add('vo-canh');
        const ten = () => AM.noi(bm ? 'buom' : k.split('-')[0]), vao = async b => {
          v.khoa = b.day = true; v.e.style.zIndex = 4; await v.toi({ x: b.x, y: b.y, s: 1 }, 190); if (!c.ok()) return; b.e.style.visibility = 'hidden'; v.dien('nay'); AM.fx('dung'); const t = KEU[k.split('-')[0]]; if (t) setTimeout(() => c.ok() && AM.fx(t), 250); phao(v.x, v.y, 18, 28); ten(); setTimeout(() => c.ok() && !bm && v.i.classList.add('lo'), 750);
          if (!--con) { goiy(null); await wait(1300); if (!c.ok()) return; vs.forEach((q, j) => { q.i.classList.remove('lo'); setTimeout(() => c.ok() && q.dien(q.k.startsWith('buom') ? 'vo-canh' : 'mua', 0), j * 90); }); AM.fx('vui'); khen();
            /* bướm rời chỗ bay lượn một vòng */
            vs.filter(q => q.k.startsWith('buom')).forEach(async (q, j) => { q.e.style.zIndex = 20; const g0 = rnd(0, 6), R = Math.min(M.W, M.H) * .26; for (let m = 0; m < 5 && c.ok(); m++) await q.toi({ x: Math.min(M.W - w * .5, Math.max(w * .5, q.x + Math.cos(g0 + m * 1.4 + j) * R)), y: Math.min(M.H * .8, Math.max(w * .5, q.y + Math.sin(g0 + m * 1.4 + j) * R * .8)), r: Math.sin(m * 2 + j) * 16 }, 430, 'muot'); }); await wait(2300); r(); } };
        keo(v, { nhap: () => { v.toi({ ...h, s: .94 }, 160).then(() => !v.khoa && v.dien('nay')); ten(); }, tha: () => {
          const b = bo.filter(b => !b.day).sort((a, b) => cach(a, v) - cach(b, v))[0], dung = bo.find(q => !q.day && q.k === k);
          /* rộng tay: gần đúng bóng là được, kể cả khi có bóng khác gần hơn một chút */
          if (dung && cach(dung, v) < w * .8 && (b === dung || cach(dung, v) < w * .55)) return vao(dung);
          if (b && cach(b, v) < w * .6) { AM.fx('sai'); AM.noi('no' + (1 + ri(2))); b.dien('lac', 500); } v.toi({ ...h, s: .94 }, 380);
        } }); return v;
      });
      goiy(() => { const v = vs.find(q => !q.khoa), b = v && bo.find(b => !b.day && b.k === v.k); return b && [v, b]; });
    });
    if (!c.ok()) return; AM.fx('vut'); [...vs, ...bo].forEach((v, i) => v.toi({ x: v.x - M.W * 1.1 }, 430, 'vao', i * 20).then(() => v.xoa())); await wait(500); if (!c.ok()) return; lop.remove(); kay.remove();
  }
  c.xong();
};
})();
