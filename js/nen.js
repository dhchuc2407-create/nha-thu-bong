/* Khung chung cho mọi trò: đặt vật lên sân khấu, chuyển động, kéo thả, gợi ý, pháo giấy, lưu nhãn dán. */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const rnd = (a, b) => a + Math.random() * (b - a), ri = n => Math.floor(Math.random() * n);
const tron = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = ri(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wait = ms => new Promise(r => setTimeout(r, ms));
/* ảnh bé do bố mẹ chọn, chỉ nằm trong máy này */
try { const b = JSON.parse(localStorage.getItem('ntb-be') || 'null'); if (b) window.BE = b.t ? b : null; } catch (e) {}
const it = matchMedia('(prefers-reduced-motion: reduce)').matches;

const san = $('#san');
const M = { W: 0, H: 0, L: true, u: 1 };   // u = cạnh ngắn / 100
function do_() { M.W = innerWidth; M.H = innerHeight; M.L = M.W >= M.H; M.u = Math.min(M.W, M.H) / 100; document.documentElement.style.setProperty('--u', M.u + 'px'); }

const E = { ra: t => 1 - (1 - t) ** 3, vao: t => t * t, deu: t => t, muot: t => t < .5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2, nay: t => { const c = 1.9; return 1 + (c + 1) * (t - 1) ** 3 + c * (t - 1) ** 2; } };
/* một vật trên sân khấu, x y là tâm */
class Vat {
  constructor(html, x, y, w, h = w, cls = '', cha = san) {
    this.e = document.createElement('div'); this.e.className = 'v ' + cls; this.e.innerHTML = `<div class="in">${html}</div>`; this.i = this.e.firstChild;
    this.w = w; this.h = h; this.e.style.width = w + 'px'; this.e.style.height = h + 'px'; this.x = x; this.y = y; this.s = 1; this.r = 0; this.ve(); cha.append(this.e);
  }
  ve() { this.e.style.transform = `translate3d(${(this.x - this.w / 2).toFixed(1)}px,${(this.y - this.h / 2).toFixed(1)}px,0) rotate(${this.r.toFixed(1)}deg) scale(${this.s.toFixed(3)})`; return this; }
  dat(o) { this.tw = 0; Object.assign(this, o); return this.ve(); }
  toi(o, ms = 400, e = 'ra', tre = 0) {
    const id = this.tw = {}; const fn = E[e];
    return new Promise(done => {
      let a, t0; const f = t => {
        if (this.tw !== id || !this.e.isConnected) return done(false);
        if (t0 === undefined) { t0 = t + tre; a = {}; for (const k in o) a[k] = this[k]; }
        if (t < t0) return requestAnimationFrame(f);
        const p = Math.min(1, (t - t0) / ms), q = fn(p); for (const k in o) this[k] = a[k] + (o[k] - a[k]) * q; this.ve();
        p < 1 ? requestAnimationFrame(f) : done(true);
      }; requestAnimationFrame(f);
    });
  }
  dien(c, ms = 700) { this.i.classList.remove(c); void this.i.offsetWidth; this.i.classList.add(c); clearTimeout(this['_' + c]); if (ms) this['_' + c] = setTimeout(() => this.i.classList.remove(c), ms); return this; }
  mat(c) { const s = this.i.querySelector('.thu'); if (s) { s.classList.remove('ha', 'cuoi', 'nham'); c && s.classList.add(c); } return this; }
  xoa() { this.e.remove(); }
}
const cach = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
/* kéo thả; mỗi ngón tay giữ một vật nên bé tì tay lên màn hình vẫn chơi được */
function keo(v, { bat, di, tha } = {}) {
  let id = null, dx, dy; const e = v.e; e.classList.add('keo');
  e.addEventListener('pointerdown', ev => {
    if (id !== null || v.khoa) return; ev.preventDefault(); id = ev.pointerId; try { e.setPointerCapture(id); } catch (_) {}
    dx = v.x - ev.clientX; dy = v.y - ev.clientY; v.tw = 0; v.s0 = v.s; v.s = v.s0 * 1.14; v.e.classList.add('dang'); v.ve(); AM.fx('nhac'); goiy(); bat && bat(v);
  });
  e.addEventListener('pointermove', ev => { if (ev.pointerId !== id) return; v.x = ev.clientX + dx; v.y = ev.clientY + dy; v.ve(); goiy(); di && di(v); });
  const het = ev => { if (ev.pointerId !== id) return; id = null; v.s = v.s0; v.e.classList.remove('dang'); v.ve(); tha && tha(v); };
  e.addEventListener('pointerup', het); e.addEventListener('pointercancel', het);
}
function cham(v, fn) { v.e.classList.add('cham'); v.e.addEventListener('pointerdown', ev => { ev.preventDefault(); if (!v.khoa) { goiy(); fn(v, ev); } }); }

/* gợi ý bằng bàn tay khi bé ngồi yên */
let gt = 0, gf = null, tay = null;
function goiy(f) { if (f !== undefined) gf = f; clearTimeout(gt); if (tay) { tay.xoa(); tay = null; } if (gf) gt = setTimeout(chi, 6500); }
async function chi() {
  const g = gf && gf(); if (!g) return goiy(); const [a, b] = g, z = 17 * M.u, off = o => ({ x: o.x + z * .22, y: o.y + z * .42 });
  const t = tay = new Vat(TAY, 0, 0, z, z, 'tay'); t.dat(off(a));
  for (let i = 0; i < 2 && tay === t; i++) {
    if (b) { t.dat(off(a)); await t.toi({ s: .85 }, 260); await t.toi(off(b), 950, 'muot'); await t.toi({ s: 1 }, 220); await wait(300); }
    else for (let j = 0; j < 2; j++) { await t.toi({ s: .8 }, 240); await t.toi({ s: 1 }, 260); }
  }
  if (tay === t) goiy();
}
const TAY = `<svg viewBox="0 0 100 100"><path d="M36 50V18C36 6 53 6 53 18V42C58 38 66 39 68 45C74 42 81 45 82 51C88 49 94 54 93 62C92 80 84 96 62 96C46 96 40 88 32 78L16 60C9 51 20 42 28 49Z" fill="#fff" stroke="#4A3560" stroke-width="5" stroke-linejoin="round"/></svg>`;

/* pháo giấy */
const MAU = ['#EF4B45', '#FFC83D', '#3F8FD9', '#5DB65A', '#FF7FA0', '#9B6BDB'];
function phao(x, y, n = 26, r = 42) {
  if (it) n = 6; const f = document.createDocumentFragment(), R = r * M.u;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'); s.className = 'ph ' + ['', 'tr', 'sq'][i % 3]; const a = rnd(0, 6.28), d = rnd(.35, 1) * R; s.style.cssText = `left:${x}px;top:${y}px;background:${MAU[i % 6]};`;
    f.append(s); s.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d * .8 - R * .25}px) rotate(${rnd(-300, 300)}deg) scale(1.1)`, opacity: 1, offset: .55, easing: 'ease-in' }, { transform: `translate(${Math.cos(a) * d * 1.15}px,${Math.sin(a) * d + R * .7}px) rotate(${rnd(-600, 600)}deg) scale(.7)`, opacity: 0 }], { duration: rnd(900, 1500), easing: 'cubic-bezier(.1,.8,.3,1)' }).onfinish = () => s.remove();
  } san.append(f);
}
const khen = () => AM.noi('ok' + (1 + ri(5)));

/* lưu trong máy */
let luu = { nhan: [], nghi: 0, nhac: true, giong: true, ai: 1 };
try { luu = Object.assign(luu, JSON.parse(localStorage.getItem('nha-thu-bong') || '{}')); } catch (e) {}
const ghi = () => { try { localStorage.setItem('nha-thu-bong', JSON.stringify(luu)); } catch (e) {} };

window.K = { gy: () => gf && gf(), $, rnd, ri, tron, wait, it, san, M, do_, Vat, cach, keo, cham, goiy, phao, khen, MAU, luu, ghi, E,
  /* chia đều n điểm trên một đoạn */
  hang: (n, a, b) => Array.from({ length: n }, (_, i) => a + (b - a) * (i + .5) / n) };
})();
