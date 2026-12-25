/* Âm thanh: giọng đọc (VOICE), tiếng động và nhạc nền đều tạo trong máy, không cần mạng. */
(() => {
let ac, out, sfx, voi, nhac, buf = {}, cur = null, timer = 0, beat = 0, tNext = 0;
const S = { nhac: true, giong: true, ai: 1 }, V = window.VOICES = window.VOICES || {}, tai = {};
const hz = m => 440 * 2 ** ((m - 69) / 12);

function mo() {
  if (ac) { if (ac.state !== 'running') ac.resume().catch(() => {}); return; }
  const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
  ac = new C(); ac.resume().catch(() => {});
  const lim = ac.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 6; lim.connect(ac.destination);
  out = ac.createGain(); out.gain.value = .9; out.connect(lim);
  sfx = ac.createGain(); sfx.gain.value = .55; sfx.connect(out);
  voi = ac.createGain(); voi.gain.value = 1.15; voi.connect(out);
  nhac = ac.createGain(); nhac.gain.value = 0; nhac.connect(out);
}
function env(g, t, a, d, v) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
function tone(f, { t = 0, d = .3, v = .4, type = 'sine', to = 0, a = .005, dest } = {}) {
  if (!ac) return; const n = ac.currentTime + t, o = ac.createOscillator(), g = ac.createGain();
  o.type = type; o.frequency.setValueAtTime(f, n); if (to) o.frequency.exponentialRampToValueAtTime(to, n + d);
  env(g, n, a, d, v); o.connect(g).connect(dest || sfx); o.start(n); o.stop(n + a + d + .05);
}
/* tiếng đàn gỗ: nốt chính và bồi âm bậc 4 tắt nhanh */
function go(m, t = 0, v = .5, dest) { const f = hz(m); tone(f, { t, d: .7, v, dest }); tone(f * 4, { t, d: .14, v: v * .28, dest }); tone(f * 9.2, { t, d: .04, v: v * .1, dest }); }
let nb;
function noise({ t = 0, d = .2, v = .3, f = 1200, q = 1, to = 0, type = 'bandpass', a = .01 } = {}) {
  if (!ac) return;
  if (!nb) { nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const x = nb.getChannelData(0); for (let i = 0; i < x.length; i++) x[i] = Math.random() * 2 - 1; }
  const n = ac.currentTime + t, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = nb; s.loop = true; b.type = type; b.Q.value = q; b.frequency.setValueAtTime(f, n); if (to) b.frequency.exponentialRampToValueAtTime(to, n + d);
  env(g, n, a, d, v); s.connect(b).connect(g).connect(sfx); s.start(n, Math.random()); s.stop(n + a + d + .05);
}
const FX = {
  cham: () => tone(520, { d: .09, v: .3, to: 760 }),
  pop: () => { const f = 380 + Math.random() * 320; tone(f, { d: .1, v: .55, to: f * 2.4 }); noise({ d: .05, v: .25, f: 2600 }); },
  nhac: () => tone(300, { d: .12, v: .3, to: 520, type: 'triangle' }),
  dung: () => [72, 76, 79, 84].forEach((m, i) => go(m, i * .075, .42)),
  xong: () => [67, 72, 76, 79, 84, 79, 84, 88].forEach((m, i) => go(m, i * .1, .42)),
  sai: () => { tone(230, { d: .16, v: .32, to: 190, type: 'triangle' }); tone(190, { t: .17, d: .24, v: .3, to: 150, type: 'triangle' }); },
  nhai: () => [0, .17, .34].forEach(t => { noise({ t, d: .07, v: .5, f: 900, q: .8 }); tone(170, { t, d: .07, v: .25, to: 110 }); }),
  boing: () => { tone(180, { d: .3, v: .4, to: 520 }); tone(360, { t: .02, d: .24, v: .12, to: 980 }); },
  vut: () => noise({ d: .28, v: .22, f: 500, to: 2600, q: 1.5 }),
  xao: () => [0, .08, .17].forEach(t => noise({ t, d: .08, v: .22, f: 3200, q: .7 })),
  bot: () => tone(700 + Math.random() * 700, { d: .06, v: .16, to: 1700 }),
  uc: () => { tone(260, { d: .12, v: .4, to: 420 }); tone(190, { t: .12, d: .1, v: .28, to: 130 }); },
  gio: () => noise({ d: .3, v: .13, f: 700, q: .5, a: .08 }),
  nuoc: () => noise({ d: .22, v: .16, f: 2400 + Math.random() * 900, q: .6, a: .04 }),
  lapp: () => [84, 88, 91, 96].forEach((m, i) => tone(hz(m), { t: i * .06, d: .35, v: .16 })),
  coi: () => [0, .32].forEach((t, i) => [392, 494, 587].forEach(f => tone(f, { t, d: i ? .6 : .2, v: .13, type: 'triangle', a: .03 }))),
  xinh: () => { for (let i = 0; i < 8; i++) noise({ t: .1 + i * .2 - i * i * .006, d: .09, v: .3, f: i % 2 ? 1500 : 900, q: .7 }); },
  to: () => { tone(420, { d: .16, v: .34, to: 620 }); noise({ d: .1, v: .1, f: 1800 }); }
};
/* nhạc nền: hộp nhạc nhẹ, giai điệu tự viết, 16 ô nhịp */
const HA = [[48, 64, 67, 72], [45, 64, 69, 72], [41, 65, 69, 72], [43, 62, 67, 71]];
const GD = [[79, 0, 76, 0, 72, 0, 76, 0], [77, 0, 76, 0, 72, 0, 69, 0], [77, 0, 81, 0, 79, 0, 77, 0], [74, 0, 79, 0, 0, 0, 0, 0],
  [84, 0, 79, 0, 76, 0, 79, 0], [81, 0, 76, 0, 72, 0, 0, 0], [81, 0, 77, 0, 76, 0, 74, 0], [79, 0, 74, 0, 71, 0, 0, 0],
  [72, 0, 76, 79, 0, 76, 0, 0], [72, 0, 76, 81, 0, 76, 0, 0], [77, 0, 74, 77, 0, 81, 0, 0], [79, 0, 0, 77, 0, 74, 0, 0],
  [84, 0, 0, 79, 76, 0, 79, 0], [81, 0, 0, 76, 72, 0, 0, 0], [77, 0, 76, 0, 74, 0, 71, 0], [72, 0, 0, 0, 0, 0, 0, 0]];
function lich() {
  if (!ac || ac.state !== 'running') return;
  if (tNext < ac.currentTime) tNext = ac.currentTime + .08;
  while (tNext < ac.currentTime + .5) {
    const bar = beat >> 3, i = beat & 7, h = HA[bar % 4], t = tNext - ac.currentTime;
    if (i === 0) tone(hz(h[0]), { t, d: 1.5, v: .3, type: 'triangle', dest: nhac, a: .02 });
    if (i % 2 === 0) tone(hz(h[1 + (i >> 1) % 3]), { t, d: .5, v: .1, type: 'triangle', dest: nhac });
    const m = GD[bar][i]; if (m) { tone(hz(m), { t, d: .9, v: .2, dest: nhac }); tone(hz(m) * 3, { t, d: .25, v: .03, dest: nhac }); }
    beat = (beat + 1) % 128; tNext += .25;
  }
}
function vol(v, s = .25) { if (ac) { nhac.gain.cancelScheduledValues(ac.currentTime); nhac.gain.setTargetAtTime(v, ac.currentTime, s); } }
let nen = false;
const AM = window.AM = {
  S, mo, go,
  /* đổi giọng đọc: 1, 2 hoặc 3; mỗi giọng một tệp, chỉ tải khi cần */
  ai(n) { S.ai = n; return tai[n] = tai[n] || new Promise(r => { const e = document.createElement('script'); e.src = 'js/voice-' + n + '.js'; e.onload = e.onerror = () => r(); document.head.append(e); }); }, fx: k => { mo(); FX[k] && FX[k](); },
  nen(on) { nen = on; clearInterval(timer); timer = 0; const ok = on && S.nhac; vol(ok ? .32 : 0); if (ok) { timer = setInterval(lich, 120); lich(); } },
  /* đọc một câu; trả về promise khi đọc xong. Câu mới cắt câu cũ. */
  async noi(k) {
    AM.im(); const my = AM.im.n; const b64 = V[S.ai] && V[S.ai][k], kk = S.ai + k;
    if (!ac || !S.giong || !b64) return new Promise(r => setTimeout(r, 700));
    if (!buf[kk]) {
      const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
      try { buf[kk] = await new Promise((r, j) => { const q = ac.decodeAudioData(u.buffer, r, j); if (q && q.catch) q.catch(j); }); } catch (e) { return; }
    }
    if (my !== AM.im.n) return;
    const n = ac.createBufferSource(); n.buffer = buf[kk]; n.connect(voi); cur = n; if (nen && S.nhac) vol(.12, .08);
    return new Promise(r => { const xong = () => { if (cur === n) { cur = null; if (nen && S.nhac) vol(.32, .5); } r(); }; n.onended = xong; setTimeout(xong, buf[kk].duration * 1000 + 400); n.start(); });
  },
  im() { AM.im.n = (AM.im.n || 0) + 1; if (cur) { try { cur.stop(); } catch (e) {} cur = null; } },
  ngu(on) { if (ac) on ? ac.suspend().catch(() => {}) : ac.resume().catch(() => {}); }
};
document.addEventListener('visibilitychange', () => AM.ngu(document.hidden));
})();
