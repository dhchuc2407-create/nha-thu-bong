/* Âm thanh: giọng đọc (voice-n.js), nhạc nền và tiếng nhạc cụ dựng sẵn (tieng.js), vài tiếng nhỏ tạo tại chỗ. Không cần mạng. */
(() => {
let ac, out, sfx, voi, nhac, buf = {}, cur = null, timer = 0, tNext = 0;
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
  voi = ac.createGain(); voi.gain.value = 1.2; voi.connect(out);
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
  trongcai: () => keu('trongcai', 1.5), tang: () => keu('tang', 1.1), chum: () => keu('chum', .6), no: () => { noise({ d: .5, v: .5, f: 700, to: 120, q: .5 }); tone(120, { d: .35, v: .4, to: 45 }); for (let i = 0; i < 6; i++) noise({ t: .15 + Math.random() * .5, d: .05, v: .12, f: 4200, q: 2 }); },
  cham: () => keu('cham', .7), tha: () => keu('tha', .7), vui: () => keu('vui', .6), nhan: () => keu('nhan', .8), lapp: () => keu('lapp', .5), vo: () => keu('vo', .55), uong: () => keu('uong', 1), danh: () => keu('danh', .8), rot: () => keu('rot', .5), chim: () => keu('chim', .4), nhogiot: () => keu('nhogiot', .6),
  ...Object.fromEntries(['cho', 'meo', 'bo', 'heo', 'ech', 'gatrong', 'cuu', 'ga'].map(k => ['t_' + k, () => keu('t_' + k, .6)])),
  pop: () => { const f = 380 + Math.random() * 320; tone(f, { d: .1, v: .55, to: f * 2.4 }); noise({ d: .05, v: .25, f: 2600 }); },
  nhac: () => keu('nhac', .5),
  dung: () => keu(['dung', 'dung2', 'dung3'][Math.random() * 3 | 0], .75),
  xong: () => { keu('xong', .8); keu('vo', .3, 1.1); },
  sai: () => keu('sai', .7),
  nhai: () => [0, .17, .34].forEach(t => { noise({ t, d: .07, v: .5, f: 900, q: .8 }); tone(170, { t, d: .07, v: .25, to: 110 }); }),
  boing: () => { keu('boing', .6); tone(200, { d: .22, v: .18, to: 480 }); },
  vut: () => noise({ d: .28, v: .22, f: 500, to: 2600, q: 1.5 }),
  xao: () => [0, .08, .17].forEach(t => noise({ t, d: .08, v: .22, f: 3200, q: .7 })),
  may: () => { tone(110, { d: .16, v: .16, type: 'sawtooth', to: 130, a: .03 }); noise({ d: .16, v: .12, f: 500, q: .8, a: .03 }); },
  bot: () => tone(700 + Math.random() * 700, { d: .06, v: .16, to: 1700 }),
  uc: () => { tone(260, { d: .12, v: .4, to: 420 }); tone(190, { t: .12, d: .1, v: .28, to: 130 }); },
  gio: () => noise({ d: .3, v: .13, f: 700, q: .5, a: .08 }),
  nuoc: () => noise({ d: .22, v: .16, f: 2400 + Math.random() * 900, q: .6, a: .04 }),
  coi: () => [0, .32].forEach((t, i) => [392, 494, 587].forEach(f => tone(f, { t, d: i ? .6 : .2, v: .13, type: 'triangle', a: .03 }))),
  xinh: () => { for (let i = 0; i < 8; i++) noise({ t: .1 + i * .2 - i * i * .006, d: .09, v: .3, f: i % 2 ? 1500 : 900, q: .7 }); },
  to: () => { tone(420, { d: .16, v: .34, to: 620 }); noise({ d: .1, v: .1, f: 1800 }); }
};
/* mp3 base64 -> AudioBuffer, giữ lại để dùng tiếp */
const giai = b64 => { const s = atob(b64), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new Promise((r, j) => { const q = ac.decodeAudioData(u.buffer, r, j); if (q && q.catch) q.catch(j); }); };
const TI = window.TIENG || {}, san = {};
const mau = k => san[k] = san[k] || giai(TI[k][0]).catch(() => null);
/* một tiếng dựng sẵn */
function keu(k, v = .8, t = 0) { if (!ac || !TI[k]) return; mau(k).then(b => { if (!b) return; const n = ac.createBufferSource(), g = ac.createGain(); n.buffer = b; g.gain.value = v; n.connect(g).connect(sfx); n.start(ac.currentTime + t); }); }
/* nhạc nền: mỗi trò một bài, vòng sau gối lên đuôi vòng trước nên không hụt nhịp */
let bai = 'nha', dangBai = '', nguon = [];
function ngung(s = .5) { nguon.forEach(([n, g]) => { try { g.gain.setTargetAtTime(0, ac.currentTime, s / 3); n.stop(ac.currentTime + s * 2); } catch (e) {} }); nguon = []; dangBai = ''; }
async function lich() {
  if (!ac || ac.state !== 'running') return; const k = bai;
  if (dangBai !== k) { ngung(); dangBai = k; tNext = 0; }
  if (tNext && tNext - ac.currentTime > 1) return; const b = await mau(k); if (!b || dangBai !== k || bai !== k || (tNext && tNext - ac.currentTime > 1)) return;
  if (tNext < ac.currentTime + .05) tNext = ac.currentTime + .1; const n = ac.createBufferSource(), g = ac.createGain(); n.buffer = b; n.connect(g).connect(nhac); n.start(tNext); tNext += TI[k][1]; nguon.push([n, g]); if (nguon.length > 2) nguon.shift();
}
function vol(v, s = .25) { if (ac) { nhac.gain.cancelScheduledValues(ac.currentTime); nhac.gain.setTargetAtTime(v, ac.currentTime, s); } }
let nen = false, MUC = .42;
const AM = window.AM = {
  S, mo, go, co: k => !!(V[S.ai] && V[S.ai][k]),
  /* đổi giọng đọc: 1, 2 hoặc 3; mỗi giọng một tệp, chỉ tải khi cần */
  ai(n) { S.ai = n; return tai[n] = tai[n] || new Promise(r => { const e = document.createElement('script'); e.src = 'js/voice-' + n + '.js'; e.onload = e.onerror = () => r(); document.head.append(e); }); }, fx: k => { mo(); FX[k] && FX[k](); },
  /* chỉnh to nhỏ của nhạc nền cho riêng một trò; nen() đưa về mức thường */
  to(v) { MUC = v; if (nen && S.nhac) vol(v); },
  nen(on, k) { MUC = .42; nen = on; if (k) bai = k; clearInterval(timer); timer = 0; const ok = on && S.nhac; vol(ok ? MUC : 0); if (ok) { timer = setInterval(lich, 200); lich(); } else if (ac) ngung(.3); },
  /* đọc một câu; trả về promise khi đọc xong. Câu mới cắt câu cũ. */
  async noi(k) {
    AM.im(); const my = AM.im.n; const b64 = V[S.ai] && V[S.ai][k], kk = S.ai + k;
    const cho0 = ms => new Promise(r => setTimeout(r, ms)); if (!ac || !S.giong || !b64) return cho0(700);
    if (ac.state !== 'running') { await Promise.race([ac.resume().catch(() => {}), cho0(500)]); if (ac.state !== 'running') return cho0(500); }
    /* máy giải mã quá lâu thì bỏ qua câu này, không để trò chơi đứng đợi */
    if (!buf[kk]) { const b = await Promise.race([giai(b64).catch(() => null), cho0(1500)]); if (!b) return; buf[kk] = b; }
    if (my !== AM.im.n) return;
    const n = ac.createBufferSource(); n.buffer = buf[kk]; n.connect(voi); cur = n; if (nen && S.nhac) vol(.13, .08);
    return new Promise(r => { const xong = () => { if (cur === n) { cur = null; if (nen && S.nhac) vol(MUC, .5); } r(); }; n.onended = xong; setTimeout(xong, buf[kk].duration * 1000 + 400); n.start(); });
  },
  im() { AM.im.n = (AM.im.n || 0) + 1; if (cur) { try { cur.stop(); } catch (e) {} cur = null; } },
  ngu(on) { if (ac) on ? ac.suspend().catch(() => {}) : ac.resume().catch(() => {}); }
};
document.addEventListener('visibilitychange', () => AM.ngu(document.hidden));
})();
