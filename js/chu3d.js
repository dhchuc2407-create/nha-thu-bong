/* Chữ phồng 3D: lấy nét phông tròn, làm dày bằng nét bo, rồi tính độ sâu từ mép để đổ sáng tối như bong bóng. */
(() => {
const lop = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const INF = 1e9;
/* khoảng cách tới mép, thuật toán Felzenszwalb */
function edt(f, n) {
  const d = new Float32Array(n * n), v = new Int32Array(n), z = new Float32Array(n + 1), g = new Float32Array(n);
  const mot = (lay, ghi) => { let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF; for (let q = 0; q < n; q++) g[q] = lay(q); for (let q = 1; q < n; q++) { let s; do { const r = v[k]; s = (g[q] + q * q - g[r] - r * r) / (2 * q - 2 * r); } while (s <= z[k] && --k > -1); k++; v[k] = q; z[k] = s; z[k + 1] = INF; } k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; ghi(q, (q - v[k]) ** 2 + g[v[k]]); } };
  for (let x = 0; x < n; x++) mot(y => f[y * n + x], (y, a) => d[y * n + x] = a);
  for (let y = 0; y < n; y++) { const r = d.slice(y * n, y * n + n); mot(x => r[x], (x, a) => d[y * n + x] = a); }
  return d;
}
const mem = (a, n, r) => { const b = new Float32Array(a.length); for (let l = 0; l < 2; l++) { for (let y = 0; y < n; y++) { let s = 0; for (let x = -r; x < n; x++) { if (x + r < n) s += a[y * n + x + r]; if (x - r - 1 >= 0) s -= a[y * n + x - r - 1]; if (x >= 0) b[y * n + x] = s / (2 * r + 1); } } for (let x = 0; x < n; x++) { let s = 0; for (let y = -r; y < n; y++) { if (y + r < n) s += b[(y + r) * n + x]; if (y - r - 1 >= 0) s -= b[(y - r - 1) * n + x]; if (y >= 0) a[y * n + x] = s / (2 * r + 1); } } } return a; };
const PHONG = s => `700 ${s}px Tron, Grand, sans-serif`;
/* trả về { mat: mặt nạ nét chữ, bong: lớp sáng tối phủ lên màu, sau: độ sâu, n: cỡ lưới, R: nửa bề dày nét } */
function khoi(ky, N, day = .05) {
  const n = Math.min(320, N), ve = (c, s) => { const x = c.getContext('2d'), W = s; let co = W; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = x.lineCap = 'round'; x.font = PHONG(co); let d = x.measureText(ky); const cao = d.actualBoundingBoxAscent + d.actualBoundingBoxDescent, rong = d.actualBoundingBoxLeft + d.actualBoundingBoxRight, net = co * day * 2, f = Math.min(W * .86 / (cao + net), W * .86 / (rong + net)); co *= f; x.font = PHONG(co); d = x.measureText(ky); x.lineWidth = co * day * 2; const X = W / 2 + (d.actualBoundingBoxLeft - d.actualBoundingBoxRight) / 2, Y = W / 2 + (d.actualBoundingBoxAscent - d.actualBoundingBoxDescent) / 2; x.fillText(ky, X, Y); x.strokeText(ky, X, Y); return x; };
  const mat = lop(N); ve(mat, N); const nho = lop(n), px = ve(nho, n).getImageData(0, 0, n, n).data, f = new Float32Array(n * n); for (let i = 0; i < n * n; i++) f[i] = px[i * 4 + 3] > 127 ? INF : 0;
  const d2 = edt(f, n), sau = new Float32Array(n * n); let R = 0; for (let i = 0; i < n * n; i++) { sau[i] = Math.sqrt(Math.min(d2[i], INF)); if (sau[i] > R) R = sau[i]; }
  const r0 = R * .92, h = new Float32Array(n * n); for (let i = 0; i < n * n; i++) { const t = Math.min(1, sau[i] / r0); h[i] = r0 * Math.sqrt(1 - (1 - t) ** 2); } mem(h, n, Math.max(1, Math.round(n / 110)));
  const b = lop(n), bx = b.getContext('2d'), im = bx.createImageData(n, n), q = im.data, lx = -.46, ly = -.62, lz = .64, hx = -.27, hy = -.36, hz = .893;
  for (let y = 1; y < n - 1; y++) for (let x = 1; x < n - 1; x++) { const i = y * n + x; if (!sau[i]) continue; let nx = (h[i - 1] - h[i + 1]) * .5, ny = (h[i - n] - h[i + n]) * .5, nz = .62; const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
    const kt = Math.max(0, nx * lx + ny * ly + nz * lz), bo = Math.max(0, nx * hx + ny * hy + nz * hz) ** 46, vien = Math.max(0, nx * .5 + ny * .75) * (1 - nz) * .9, sang = Math.min(1, bo * .95 + Math.max(0, kt - .7) * .75), toi = Math.max(0, .62 - kt) * .85, o = i * 4;
    if (sang > toi) { q[o] = q[o + 1] = q[o + 2] = 255; q[o + 3] = sang * 255; } else { const s = Math.max(0, toi - vien * .35); q[o] = 70 + vien * 120; q[o + 1] = 18 + vien * 60; q[o + 2] = 96 + vien * 60; q[o + 3] = s * 235; } }
  bx.putImageData(im, 0, 0); const bong = lop(N), gx = bong.getContext('2d'); gx.imageSmoothingQuality = 'high'; gx.drawImage(b, 0, 0, N, N); gx.globalCompositeOperation = 'destination-in'; gx.drawImage(mat, 0, 0);
  return { mat, bong, sau, n, R };
}
/* một chữ tô sẵn một màu (hoặc nhiều màu chuyển), trả về data URL */
const kho = {};
function anh(ky, mau, N = 200, day) {
  const k = ky + mau + N; if (kho[k]) return kho[k]; const { mat, bong } = khoi(ky, N, day), c = lop(N), x = c.getContext('2d'); x.drawImage(mat, 0, 0); x.globalCompositeOperation = 'source-in'; if (Array.isArray(mau)) { const g = x.createLinearGradient(0, 0, N, N); mau.forEach((m, i) => g.addColorStop(i / (mau.length - 1), m)); x.fillStyle = g; } else x.fillStyle = mau; x.fillRect(0, 0, N, N); x.globalCompositeOperation = 'source-over'; x.drawImage(bong, 0, 0); return kho[k] = c.toDataURL();
}
window.CHU3 = { khoi, anh, lop, san: () => document.fonts ? Promise.race([document.fonts.load('700 60px Tron', 'AĂƯơđ1'), new Promise(r => setTimeout(r, 1200))]) : Promise.resolve() };
})();
