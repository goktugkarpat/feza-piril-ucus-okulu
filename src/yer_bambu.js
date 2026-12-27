/* Dünya 18: bambu bahçesi. MV.yer.bambu = { kur(ctx) → grup, guncelle(dt, t), isik, birak() }. Sahibi: yer18.
   Yapı (uzaktan yakına): şeftali göğü ve iri solgun güneş → bulutlar → sisli sütun dağlar → beş katlı pagoda (z -66), göğe süzülen kâğıt fenerler → bambuluklar, şeftali ağaçları, kırmızı ay köprüsü ve dere
         → bambu yiyen hasır şapkalı baba panda (z -11), ipe asılı fenerler, turnalar → alçak ön süs, dökülen bambu yaprakları. Resimler açılışta tuvale boyanır; dışarıdan dosya yok.
   Hepsi renderOrder<0 ve derinliksiz: karakter ve kule her zaman öndedir. Uzun bitkiler yalnız x<11 ve x>36'da; kulenin arkası sakin kalır. */
(function () {
  'use strict';
  const PI = Math.PI, kis = MV.kis, yum = MV.yum, kar = MV.kar, SIRA = -100;
  const C1 = '#7d8db8', C2 = '#5a4a86', C3 = '#33245c', MU = '#2b1540';           // çizgi: uzak, orta, yakın, göz

  /* ================= tuval boyası (birim ölçüsü, y yukarı) ================= */
  const yol = f => { const p = new Path2D(); f(p); return p; };
  function egri(P, acik) { // yumuşak eğri; [x, y, 1] sivri köşe
    const n = P.length, p = new Path2D(), T = i => { const b = P[i]; if (b[2]) return [0, 0]; const a = acik ? P[Math.max(0, i - 1)] : P[(i + n - 1) % n], c = acik ? P[Math.min(n - 1, i + 1)] : P[(i + 1) % n]; return [(c[0] - a[0]) / 6, (c[1] - a[1]) / 6]; };
    p.moveTo(P[0][0], P[0][1]); for (let i = 0; i < (acik ? n - 1 : n); i++) { const j = (i + 1) % n, a = P[i], b = P[j], s = T(i), e = T(j); p.bezierCurveTo(a[0] + s[0], a[1] + s[1], b[0] - e[0], b[1] - e[1], b[0], b[1]); } if (!acik) p.closePath(); return p;
  }
  const el = (x, y, rx, ry, a) => yol(p => p.ellipse(x, y, rx, ry === undefined ? rx : ry, a || 0, 0, 2 * PI));
  const gec = (g, x0, y0, x1, y1, R) => { const d = g.createLinearGradient(x0, y0, x1, y1); R.forEach((r, i) => d.addColorStop(i / (R.length - 1), r)); return d; };
  const alf = (r, a) => { const n = parseInt(r.slice(1), 16); return `rgba(${n >> 16},${n >> 8 & 255},${n & 255},${a})`; };
  const cz = (g, p, w, r) => { g.lineWidth = w; g.strokeStyle = r; g.lineCap = g.lineJoin = 'round'; g.stroke(p); };
  const leke = (g, x, y, rx, ry, a, r) => { g.fillStyle = r || 'rgba(255,255,255,.92)'; g.fill(el(x, y, rx, ry, a)); };
  function hilal(g, p, dx, dy, r, yer) { const q = new Path2D(); q.rect(-99, -99, 198, 198); q.addPath(p, new DOMMatrix(yer ? [1, 0, 0, 1 + dy / yer, dx, 0] : [1, 0, 0, 1, dx, dy])); g.fillStyle = r; g.fill(q, 'evenodd'); }
  function ic(g, p, o) { g.save(); g.clip(p); if (o.ic) o.ic(g); if (o.g) { const c = o.gr || '#5a2f86'; hilal(g, p, -o.g * .8, o.g, alf(c, .20), o.yer); hilal(g, p, -o.g * .38, o.g * .48, alf(c, .24), o.yer); } if (o.i) hilal(g, p, o.i * .75, -o.i, o.ir || 'rgba(255,255,240,.50)', o.yer); if (o.son) o.son(g); g.restore(); }
  function sekil(g, p, o) { if (o.k) cz(g, p, o.k * 2, o.c); g.fillStyle = o.r; g.fill(p); ic(g, p, o); }
  /* tırtıklı yumuşak öbek (çalı, bulut, ağaç tepesi) */
  function obek(x, y, rx, ry, n, rnd, taban) { const P = []; for (let i = 0; i < n; i++) { const a = PI / 2 + i / n * 2 * PI, k = 1 + (rnd() - .5) * .10; let yy = Math.sin(a) * ry * k; if (taban !== undefined && yy < -ry * taban) yy = -ry * taban + (yy + ry * taban) * .25; P.push([x + Math.cos(a) * rx * k, y + yy]); }
    return yol(p => { p.moveTo(P[0][0], P[0][1]); for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = (b[1] - a[1]) / l, ny = -(b[0] - a[0]) / l, d = l * .50; p.bezierCurveTo(a[0] + nx * d, a[1] + ny * d, b[0] + nx * d, b[1] + ny * d, b[0], b[1]); } p.closePath(); }); }
  /* öbekleri tek kütle gibi çizer: önce hepsinin mürekkebi, sonra arkadan öne boya. R: [ışık, gövde, gölge, çizgi] */
  function kume(g, L, R, k, rnd, yap) {
    const Y = L.map(q => obek(q[0], q[1], q[2], q[3], q[4], rnd, q[5])); Y.forEach(p => cz(g, p, k * 2, R[3]));
    Y.forEach((p, i) => { const [x, y, rx, ry] = L[i]; cz(g, p, k * .9, alf(R[3], .55)); g.fillStyle = gec(g, x - rx * .4, y + ry, x + rx * .4, y - ry * .9, [R[0], R[1], R[1], R[2]]); g.fill(p); g.save(); g.clip(p); hilal(g, p, -rx * .10, ry * .18, alf(R[3], .16)); hilal(g, p, rx * .06, -ry * .11, 'rgba(255,255,225,.45)');
      for (let j = 0; j < (yap || 8); j++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * .8, X = x + Math.cos(a) * rx * d, Yy = y + Math.sin(a) * ry * d, w = rx * (.10 + .07 * rnd()); cz(g, yol(q => { q.arc(X, Yy, w, .35, 2.5); }), k * .7, Yy > y ? 'rgba(255,255,225,.55)' : alf(R[3], .30)); } g.restore(); });
  }
  /* yaprakçık: kökten uca dolgun, ucu yumuşak */
  function yaprakY(x, y, a, l, w) { const c = Math.cos(a), s = Math.sin(a), Q = (u, v) => [x + c * u * l - s * v * w, y + s * u * l + c * v * w]; return yol(p => { p.moveTo(x, y); p.bezierCurveTo(...Q(.22, 1.0), ...Q(.74, .92), ...Q(1, .06)); p.bezierCurveTo(...Q(.76, -.72), ...Q(.25, -1.0), x, y); p.closePath(); }); }
  /* kıvrık gövde: orta çizgi P [x,y,yarıçap] → dolgun, halkalı */
  function govde(g, P, R, k, c, hal) {
    const S = [], D = [], n = P.length, N = P.map((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; }); P.forEach((p, i) => { const u = i === 0 || i === n - 1 ? 1 : 0; S.push([p[0] + N[i][0] * p[2], p[1] + N[i][1] * p[2], u]); D.unshift([p[0] - N[i][0] * p[2], p[1] - N[i][1] * p[2], u]); });
    const p = egri(S.concat(D)), r0 = P[0][2]; sekil(g, p, { r: gec(g, P[0][0] - r0, 0, P[0][0] + r0, 0, R), k, c, g: r0 * .55, gr: '#5a1f5c', i: r0 * .16, ir: 'rgba(255,236,190,.6)', ic: g => { for (let i = 0; i < n - 1; i++) for (let j = 0; j < hal; j++) { const t = (j + .5) / hal, x = kar(P[i][0], P[i + 1][0], t), y = kar(P[i][1], P[i + 1][1], t), r = kar(P[i][2], P[i + 1][2], t), nx = kar(N[i][0], N[i + 1][0], t), ny = kar(N[i][1], N[i + 1][1], t), f = r * .34; const q = yol(q => { q.moveTo(x + nx * r, y + ny * r + f); q.quadraticCurveTo(x, y - f, x - nx * r, y - ny * r + f); }); cz(g, q, k * 1.0, alf(c, .55)); g.save(); g.translate(0, -k * 1.1); cz(g, q, k * .8, 'rgba(255,240,200,.45)'); g.restore(); } } }); return p;
  }
  /* iri parlak göz */
  function goz(g, x, y, r, ren, k, c, bx) { bx = bx || 0; sekil(g, el(x, y, r, r * 1.14), { r: '#fffdf6', k, c }); g.save(); g.clip(el(x, y, r, r * 1.14)); g.fillStyle = gec(g, x, y + r, x, y - r, [ren[1], ren[0]]); g.fill(el(x + bx * r, y - r * .04, r * .76, r * .90)); leke(g, x + bx * r, y - r * .02, r * .46, r * .58, 0, MU); leke(g, x + bx * r, y - r * .62, r * .42, r * .17, 0, alf(ren[2] || '#ffe39a', .75)); g.restore(); leke(g, x + bx * r - r * .26, y + r * .40, r * .27, r * .30); leke(g, x + bx * r + r * .30, y - r * .24, r * .12, r * .13); }
  const YES = ['#d2f07c', '#93d468', '#46a566', '#1f5f56'], YES2 = ['#e6f79a', '#b6e172', '#62b868', '#28685a'], JAD = ['#b9f0c6', '#74cfa4', '#3a9c8c', '#1c5a60'], UZK = ['#d6f2cc', '#a8dcbc', '#7cc0b0', '#7f9db0'];
  const UZS = ['#cfeebb', '#a2d8a8', '#78bca4'], YKS = ['#d8f08a', '#93cf62', '#4fa05e'], SAR = ['#f6f0a0', '#d9d868', '#a3b254'];

  /* bambu gövdesi: boğumlu, hafif eğik; R: [ışık, orta, gölge]. Döner: t → [x, y, açı] */
  function kamis(g, x, y, H, r, eg, R, k, c, n) {
    const P = t => [x + eg * t * t, y + H * t], S = []; for (let i = 0; i < n; i++) S.push([P(i / n), P((i + 1) / n), r * (1 - .32 * i / n), r * (1 - .32 * (i + 1) / n)]);
    S.forEach(([a, b, r0, r1], i) => { const d = Math.atan2(b[0] - a[0], b[1] - a[1]), L = Math.hypot(b[0] - a[0], b[1] - a[1]); g.save(); g.translate(a[0], a[1]); g.rotate(-d);
      const p = yol(q => { q.moveTo(-r0 * 1.08, 0); q.bezierCurveTo(-r0 * .86, L * .16, -r1 * .86, L * .82, -r1 * 1.06, L); q.lineTo(r1 * 1.06, L); q.bezierCurveTo(r1 * .86, L * .82, r0 * .86, L * .16, r0 * 1.08, 0); q.closePath(); });
      cz(g, p, k * 2, c); g.fillStyle = gec(g, -r0, 0, r0, 0, [R[0], R[1], R[1], R[2]]); g.fill(p); g.save(); g.clip(p);
      g.fillStyle = gec(g, 0, 0, 0, L * .34, [alf('#1c5a60', .34), alf('#1c5a60', 0)]); g.fillRect(-r0 * 1.2, 0, r0 * 2.4, L * .34); g.fillStyle = gec(g, 0, L, 0, L * .78, ['rgba(255,255,236,.62)', 'rgba(255,255,236,0)']); g.fillRect(-r0 * 1.2, L * .78, r0 * 2.4, L * .22);
      leke(g, -r0 * .42, L * .52, r0 * .15, L * .30, 0, 'rgba(255,255,240,.58)'); for (let j = 0; j < 3; j++) cz(g, yol(q => { q.moveTo(r0 * (.05 + j * .28), L * (.2 + .13 * ((i + j) % 3))); q.lineTo(r0 * (.05 + j * .26), L * (.55 + .12 * ((i * 2 + j) % 3))); }), r0 * .07, alf(R[2], .55)); g.restore();
      if (i) { const h = r0 * .30, q = yol(q => q.roundRect(-r0 * 1.24, -h * .6, r0 * 2.48, h * 1.2, h * .6)); cz(g, q, k * 1.7, c); g.fillStyle = gec(g, -r0, 0, r0, 0, [R[0], R[0], R[2]]); g.fill(q); leke(g, -r0 * .4, h * .12, r0 * .5, h * .2, 0, 'rgba(255,255,240,.75)'); } g.restore(); });
    return t => { const a = P(t), b = P(Math.min(1, t + .02)); return [a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0])]; };
  }
  /* bambu dalcığı: ince sap, ucuna doğru sarkan uzun sivri yapraklar */
  function dalcik(g, x, y, a, L, n, l, R, k, kisa) {
    const N = [], B = [], yon = Math.cos(a) >= 0 ? 1 : -1; for (let i = 0; i <= n; i++) { const t = i / n; N.push([x + Math.cos(a) * L * t, y + Math.sin(a) * L * t - L * .28 * t * t]); }
    for (let i = n; i >= 1; i--) { const [px, py] = N[i], t = i / n, u = l * (.72 + .34 * Math.sin(t * PI)), sa = i % 2 ? .30 : -1.0, q = Math.atan2(Math.sin(a) + sa - .5 * t, Math.cos(a)); B.push([yaprakY(px, py, q, u, u * .15), px, py, q, u, i % 2]); }
    B.push([yaprakY(N[n][0], N[n][1], a - yon * .45, l * 1.05, l * .15), N[n][0], N[n][1], a - yon * .45, l, 1]); const s = egri(N, true);
    cz(g, s, k * 2.6, R[3]); B.forEach(b => cz(g, b[0], k * 2, R[3])); cz(g, s, k * 1.1, R[1]);
    B.forEach(([p, bx, by, q, u, on]) => { g.fillStyle = gec(g, bx, by, bx + Math.cos(q) * u, by + Math.sin(q) * u, on ? [R[1], R[0]] : [R[2], R[1]]); g.fill(p); if (!kisa) cz(g, yol(z => { z.moveTo(bx + Math.cos(q) * u * .1, by + Math.sin(q) * u * .1); z.lineTo(bx + Math.cos(q) * u * .80, by + Math.sin(q) * u * .80); }), k * .5, on ? 'rgba(255,255,220,.6)' : alf(R[3], .35)); });
  }

  /* ================= resimler: ad → [kat, genişlik, yükseklik, piksel/birim, çiz(g, rnd)]; köken alt orta ================= */
  const R = {};
  /* sisli taş dağ: dolgun sütunlar, tepesi ağaçlı */
  const dag = (L, k, c, yes, tas) => (g, rnd) => L.forEach(([x, w, h, e], j) => {
    const p = egri([[x - w * 1.12, 0, 1], [x - w * .98, h * .22], [x - w * (.90 + .06 * e), h * .5], [x - w * .84, h * .76], [x - w * .56, h * .94], [x - w * .06, h], [x + w * .50, h * .95], [x + w * .82, h * .78], [x + w * .86, h * .52], [x + w * .98, h * .24], [x + w * 1.14, 0, 1]]);
    sekil(g, p, { r: gec(g, x - w, h, x + w, h * .1, tas), k, c, yer: h, g: w * .34, gr: '#4a5fa0', i: w * .06, ic: g => {
      for (let i = 0; i < 7; i++) { const X = x + (i - 3) * w * .27 + rnd() * .3, y0 = h * (.92 - .1 * rnd()), y1 = h * (.30 + .3 * rnd()); cz(g, egri([[X, y0], [X + .25, (y0 + y1) / 2 + .6], [X - .2, y1]], true), .20, i % 2 ? 'rgba(255,255,244,.42)' : 'rgba(70,90,150,.24)'); }
      for (let i = 0; i < 5; i++) { const y = h * (.18 + .15 * i), s = i % 2 ? 1 : -1; const q = egri([[x + s * w * 1.2, y + .7], [x + s * w * .55, y + .55], [x + s * w * .30, y], [x + s * w * .6, y - .35], [x + s * w * 1.2, y - .2]]); g.fillStyle = 'rgba(120,190,160,.38)'; g.fill(q); }
      g.fillStyle = gec(g, 0, 0, 0, h * .42, ['rgba(255,240,222,.95)', 'rgba(255,240,222,0)']); g.fillRect(x - w * 1.3, 0, w * 2.6, h * .42); } });
    kume(g, [[x - w * .42, h * .90, w * .40, w * .26, 8, .5], [x + w * .44, h * .90, w * .40, w * .25, 8, .5], [x + .02 * w, h * .99, w * .50, w * .34, 9, .55]], yes, k * .75, rnd, 6);
    kume(g, [[x + (e ? w * .74 : -w * .74), h * .56, w * .24, w * .16, 7, .5]], yes, k * .7, rnd, 4); });
  const DC = '#7d8db8', TAS = ['#e8f0e2', '#b9d3d6', '#9fbccf'], DY = ['#d8f3c4', '#a5dab4', '#79bcaa', DC];
  R.dag1 = [0, 27, 31, 13, dag([[-7.0, 4.6, 19, 1], [6.8, 5.0, 23, 0], [.2, 4.4, 29, 1]], .17, DC, DY, TAS)];
  R.dag2 = [0, 22, 21, 13, dag([[4.6, 4.6, 18.6, 0], [-4.4, 4.9, 13.5, 1]], .17, DC, DY, TAS)];
  R.sirt = [0, 51, 8, 12, (g, rnd) => { const L = []; for (let i = 0; i < 9; i++) L.push([-19.5 + i * 4.9, 3.6 + 1.1 * Math.sin(i * 1.9 + .4), 3.4 + .5 * rnd(), 2.2 + .5 * rnd(), 9]); for (let i = 0; i < 10; i++) L.push([-20.4 + i * 4.5, 1.8, 2.8, 2.2, 9, .85]); kume(g, L, UZK, .13, rnd, 7); }];
  const bulut = (w, h, L) => [0, w, h, 14, (g, rnd) => kume(g, L, ['#fffdf4', '#fff1de', '#ffd8c0', '#cf9fae'], .11, rnd, 5)];
  R.bulut1 = bulut(17, 6.4, [[-5.0, 2.1, 2.8, 1.5, 9, .6], [4.9, 2.1, 2.7, 1.4, 9, .6], [-.6, 3.2, 3.6, 2.2, 10], [-2.4, 1.9, 3.2, 1.4, 9, .55], [2.2, 1.9, 3.2, 1.4, 9, .55]]);
  R.bulut2 = bulut(12, 4.6, [[2.8, 1.8, 2.4, 1.2, 8, .6], [-1.0, 2.3, 2.6, 1.6, 9], [-3.2, 1.5, 2.0, 1.0, 8, .6], [.6, 1.4, 2.8, 1.0, 8, .6]]);
  /* sis kuşağı: çizgisiz, yumuşak */
  R.sis = [0, 50, 6, 8, g => { for (const [x, y, w, h, a] of [[-8, 2.7, 14.5, 2.1, .85], [9, 2.3, 13.5, 1.9, .8], [0, 3.6, 10, 1.7, .55]]) { g.save(); g.translate(x, y); g.scale(w, h); const d = g.createRadialGradient(0, 0, .1, 0, 0, 1); d.addColorStop(0, `rgba(255,246,230,${a})`); d.addColorStop(.6, `rgba(255,244,226,${a * .55})`); d.addColorStop(1, 'rgba(255,244,226,0)'); g.fillStyle = d; g.fillRect(-1, -1, 2, 2); g.restore(); } }];

  /* beş katlı pagoda: mercan çatılar, altın süsler, sıcak pencereler */
  R.pagoda = [1, 25, 35, 25, (g, rnd) => {
    const k = .13, c = C2, tp = egri([[-12.0, 0, 1], [-11.0, 2.2], [-8.6, 3.9], [-4, 4.7], [4, 4.7], [8.6, 3.9], [11.0, 2.2], [12.0, 0, 1]]);
    sekil(g, tp, { r: gec(g, -4, 5, 6, 0, ['#cfeea0', '#8fd18a', '#5fb394']), k, c, yer: 5, g: 1.1, i: .25, ic: g => { for (let i = 0; i < 5; i++) cz(g, egri([[-12, .4 + i * .8], [-5, 1.3 + i * .8], [5, 1.3 + i * .8], [12, .4 + i * .8]], true), .22, 'rgba(235,255,190,.42)'); } });
    for (let i = 5; i >= 0; i--) { const w = 1.9 + i * .28, y = 4.9 - i * .82; sekil(g, yol(q => q.roundRect(-w, y - .8, w * 2, .8, .12)), { r: i % 2 ? '#ffe9cf' : '#fff6e2', k: .09, c, g: .12 }); }
    let y = 4.7; const K = [[4.9, 3.3, 7.6], [4.2, 3.0, 6.7], [3.5, 2.75, 5.8], [2.8, 2.5, 4.9], [2.1, 2.25, 4.0]];
    sekil(g, yol(q => q.roundRect(-6.0, y, 12.0, .85, .15)), { r: gec(g, 0, y + .8, 0, y, ['#fff3dc', '#e3c9c4']), k, c }); y += .85;
    K.forEach(([w, h, W], i) => {
      sekil(g, yol(q => q.rect(-w, y, w * 2, h + .5)), { r: gec(g, -w, 0, w, 0, ['#fffaea', '#ffeed4', '#efcfc0']), k, c, ic: g => {
        g.fillStyle = gec(g, 0, y + h, 0, y + h - 1.1, ['rgba(120,40,90,.50)', 'rgba(120,40,90,0)']); g.fillRect(-w, y + h - 1.1, w * 2, 1.7); } });
      const n = i < 2 ? 5 : i < 4 ? 3 : 1; for (let j = 0; j < n; j++) { const X = (j - (n - 1) / 2) * w * 1.72 / Math.max(n, 1.6), ww = Math.min(w * .60 / Math.max(n, 1.4), .62) + .10, kap = i === 0 && j === 2, hh = kap ? h * .80 : h * .52, Y = kap ? y : y + h * .16; const p = yol(q => { q.moveTo(X - ww, Y); q.lineTo(X - ww, Y + hh * .62); q.bezierCurveTo(X - ww, Y + hh * 1.12, X + ww, Y + hh * 1.12, X + ww, Y + hh * .62); q.lineTo(X + ww, Y); q.closePath(); });
        sekil(g, p, { r: kap ? gec(g, 0, Y + hh, 0, Y, ['#e8604f', '#b8405a']) : gec(g, 0, Y + hh, 0, Y, ['#fff3a8', '#ffc55c']), k: .09, c, ic: g => { if (kap) { cz(g, yol(q => { q.moveTo(X, Y); q.lineTo(X, Y + hh); }), .09, c); for (const s of [-1, 1]) leke(g, X + s * .22, Y + hh * .45, .10, .10, 0, '#ffd65e'); } else cz(g, yol(q => { q.moveTo(X, Y); q.lineTo(X, Y + hh); q.moveTo(X - ww, Y + hh * .5); q.lineTo(X + ww, Y + hh * .5); }), .08, '#c4524f'); } }); }
      for (const s of [-1, 1]) for (const e of i < 3 ? [.96, .52] : [.95]) { const X = s * w * e; if (i > 1 && e < .9) continue; sekil(g, yol(q => q.roundRect(X - .19, y, .38, h, .1)), { r: gec(g, X - .2, 0, X + .2, 0, ['#ff8a6c', '#d64a55']), k: .07, c }); }
      sekil(g, yol(q => q.rect(-w - .35, y, w * 2 + .7, .32)), { r: '#ffd06a', k: .07, c });
      y += h; const H = i === 4 ? 3.3 : 2.25, u = i === 4 ? .25 : K[i + 1][0] + .5;     // çatı: ortası çukur, uçları yukarı kıvrık
      const ca = yol(q => { q.moveTo(-u, y + H); q.bezierCurveTo(-u - .5, y + H * .45, -W * .72, y + .34, -W - .55, y + .98); q.bezierCurveTo(-W - .2, y + .10, -W * .80, y - .42, -W * .55, y - .42); q.quadraticCurveTo(0, y - .66, W * .55, y - .42); q.bezierCurveTo(W * .80, y - .42, W + .2, y + .10, W + .55, y + .98); q.bezierCurveTo(W * .72, y + .34, u + .5, y + H * .45, u, y + H); q.closePath(); });
      sekil(g, ca, { r: gec(g, -W * .4, y + H, W * .3, y - .4, ['#ff9d78', '#f0655c', '#c8415f']), k, c, g: .38, gr: '#5a1f6c', i: .14, ir: 'rgba(255,226,180,.65)', ic: g => { const m = Math.round(W * 2.6); for (let j = 0; j <= m; j++) { const t = j / m * 2 - 1; cz(g, yol(q => { q.moveTo(t * u, y + H); q.quadraticCurveTo(t * (u + W) * .46, y + H * .30, t * W * 1.02, y - .5); }), .10, 'rgba(120,30,84,.42)'); } for (const v of [.30, .58]) cz(g, yol(q => { q.moveTo(-W, y + H * v + .5); q.quadraticCurveTo(0, y + H * v - .45, W, y + H * v + .5); }), .12, 'rgba(255,214,170,.40)'); } });
      const ke = yol(q => { q.moveTo(-W - .55, y + .98); q.bezierCurveTo(-W - .2, y + .10, -W * .80, y - .42, -W * .55, y - .42); q.quadraticCurveTo(0, y - .66, W * .55, y - .42); q.bezierCurveTo(W * .80, y - .42, W + .2, y + .10, W + .55, y + .98); }); cz(g, ke, .30 + k * 1.6, c); cz(g, ke, .30, '#ffd06a');
      for (const s of [-1, 1]) { sekil(g, el(s * (W + .55), y + 1.05, .24, .26), { r: '#ffe08a', k: .07, c }); const X = s * W * .86; cz(g, yol(q => { q.moveTo(X, y - .1); q.lineTo(X, y - .6); }), .09, c); sekil(g, el(X, y - .85, .30, .34), { r: gec(g, X - .3, 0, X + .3, 0, ['#ffe07a', '#ff9a4a']), k: .07, c }); }
      y += i === 4 ? H : H - .55; });
    sekil(g, yol(q => q.roundRect(-.16, y - .2, .32, 3.0, .1)), { r: '#ffc751', k: .09, c }); [[.62, .3], [.50, 1.0], [.38, 1.6]].forEach(([r, h]) => sekil(g, el(0, y + h, r, .24), { r: gec(g, -r, 0, r, 0, ['#fff0a0', '#ffb63e']), k: .08, c })); sekil(g, egri([[0, y + 3.7, 1], [-.42, y + 2.8], [0, y + 2.3], [.42, y + 2.8]]), { r: gec(g, 0, y + 3.6, 0, y + 2.3, ['#fff6b0', '#ffb63e']), k: .09, c });
    kume(g, [[-9.8, 2.6, 2.2, 1.7, 9, .6], [9.6, 2.7, 2.3, 1.8, 9, .6], [-7.5, 3.6, 1.8, 1.4, 8, .6], [7.4, 3.6, 1.7, 1.3, 8, .6]], ['#d8f59a', '#9bd884', '#58b08a', c], .10, rnd, 7); kume(g, [[-11.0, 1.2, 1.5, 1.1, 8, .6], [11.0, 1.2, 1.5, 1.1, 8, .6], [-5.6, 3.0, 1.2, .8, 7, .5], [5.6, 3.0, 1.2, .8, 7, .5]], ['#ffe9d4', '#ffc0a4', '#f08f8c', c], .09, rnd, 5); }];

  /* ---- orta uzaklık ---- */
  R.kopru = [1, 17, 7.2, 30, (g, rnd) => { // kırmızı ay köprüsü
    const k = .09, c = C2, u = t => 1.0 + 3.5 * Math.sin(t * PI), X = t => -7.4 + 14.8 * t, ust = [], alt = []; for (let i = 0; i <= 14; i++) { const t = i / 14; ust.push([X(t), u(t), i % 14 ? 0 : 1]); alt.unshift([X(t) * .93, u(t) - .95 - .45 * (1 - Math.sin(t * PI)), i % 14 ? 0 : 1]); }
    for (const x of [-3.6, 3.6]) sekil(g, yol(q => q.roundRect(x - .28, 0, .56, 3.4, .1)), { r: '#b8405a', k, c }); 
    const kork = (dy, r, a) => { const P = []; for (let i = 0; i <= 14; i++) P.push([X(i / 14), u(i / 14) + dy]); const e = egri(P, true); cz(g, e, .26 + k * 2, c); cz(g, e, .26, r); g.save(); g.translate(0, .06); cz(g, e, .07, 'rgba(255,230,190,.7)'); g.restore(); };
    kork(1.55, '#d64a55'); for (let i = 1; i < 14; i++) { const t = i / 14, h = 1.5; sekil(g, yol(q => q.rect(X(t) - .10, u(t), .20, h)), { r: '#e8604f', k: .06, c }); }
    sekil(g, egri(ust.concat(alt)), { r: gec(g, 0, 4.6, 0, 0, ['#ff9d78', '#ea5c58', '#b8405a']), k, c, g: .3, gr: '#5a1f6c', i: .12, ic: g => { for (let i = 0; i < 26; i++) { const t = i / 26; cz(g, yol(q => { q.moveTo(X(t), u(t)); q.lineTo(X(t) * .95, u(t) - 1.4); }), .06, 'rgba(100,24,80,.4)'); } } }); kork(1.5, '#f0655c'); kork(.82, '#f0655c');
    for (const t of [.02, .27, .5, .73, .98]) { sekil(g, yol(q => q.roundRect(X(t) - .19, u(t) - .1, .38, 1.95, .08)), { r: gec(g, X(t) - .2, 0, X(t) + .2, 0, ['#ff8a6c', '#d64a55']), k: .07, c }); sekil(g, el(X(t), u(t) + 2.05, .27, .26), { r: '#ffd76a', k: .07, c }); }
    kume(g, [[-7.6, .5, 1.0, .7, 7, .5], [7.6, .5, 1.0, .7, 7, .5]], ['#d8f59a', '#93d468', '#46a566', c], .08, rnd, 4); }];
  /* şeftali çiçeği ağacı ve yassı tepeli çam */
  const TC = [{ murekkep: '#8a4058', koyu: '#f0917e', orta: '#ffb79a', acik: '#ffd6bc', isik: '#fff0e0', cicek: '#fffaf0' }, { murekkep: '#1c5a60', koyu: '#3a9c8c', orta: '#62c09a', acik: '#98e0ac', isik: '#d4f6c0' }];
  const agac = t => (g, rnd) => { const k = .085, c = C2, W = t ? ['#c98a72', '#9a5f60'] : ['#b98078', '#8a5268']; leke(g, .3, .22, 2.6, .24, 0, 'rgba(40,80,90,.22)');
    govde(g, [[.6, 4.6, .26], [1.9, 5.8, .20], [3.0, 6.5, .12]], W, k, c, 1); govde(g, [[-.3, 5.4, .24], [-1.9, 7.0, .18], [-3.0, 7.7, .12]], W, k, c, 1); govde(g, [[-.4, 0, .66], [.35, 1.5, .46], [.75, 3.2, .40], [.1, 5.0, .34], [.2, 7.6, .22]], W, k, c, 2);
    const tac = (x, y, w, tur) => { g.save(); g.translate(x - w / 2, y + w * .5); g.scale(w / 400, -w / 400); MV.yaprakBoya.tac(g, 400, rnd, TC[t], tur); g.restore(); }; if (!MV.yaprakBoya) return; tac(3.0, 7.0, 4.4, 'cali'); tac(-2.9, 8.0, 4.8, 'cali'); tac(.3, 9.3, 6.2, 'genis'); };
  R.agacS = [1, 11.4, 13, 27, agac(0)]; R.agacC = [1, 11.4, 13, 27, agac(1)];
  /* uzak bambuluk: sık gövdeler, sarkan tepeler */
  R.koru = [1, 15, 20, 24, (g, rnd) => { const k = .075, c = C2, U = [];
    for (const [x, H, e, r] of [[-4.6, 16.4, -1.4, .26], [-1.6, 17.6, -.6, .28], [1.9, 17.2, 1.0, .27], [4.8, 15.8, 1.7, .25], [-3.1, 14.2, -1.6, .30], [.2, 15.4, .5, .32], [3.4, 14.0, 1.4, .30]]) U.push([kamis(g, x, 0, H, r, e, UZS, k, c, 9), x, H]);
    U.forEach(([f], j) => { for (let i = 0; i < 9; i++) { const t = .46 + i * .067, [x, y] = f(Math.min(1, t)), s = (i + j) % 2 ? 1 : -1; dalcik(g, x, y, s > 0 ? .55 - .3 * rnd() : PI - .55 + .3 * rnd(), 1.1 + .5 * rnd(), 4, 1.45, j < 4 ? JAD : i % 3 ? YES : YES2, k * .8, 1); } });
    kume(g, [[-5.0, .7, 1.7, 1.1, 8, .6], [5.0, .7, 1.7, 1.1, 8, .6], [0, .55, 2.4, .9, 8, .6]], ['#cff2b0', '#8fd498', '#4fae90', c], .08, rnd, 6); }];

  /* ---- yakın ---- */
  const kamisC = (L, H0) => (g, rnd) => { const k = .06, c = C3; leke(g, .1, .22, 2.0, .20, 0, 'rgba(24,70,70,.30)'); const F = L.map(([x, H, r, e, s]) => kamis(g, x, .1, H, r, e, s ? SAR : YKS, k, c, Math.round(H / 1.65)));
    F.forEach((f, j) => { const n = Math.round(L[j][1] * .72); for (let i = 0; i < n; i++) { const t = .42 + .58 * (i + .5) / n, [x, y] = f(t), s = (i + j) % 2 ? 1 : -1; dalcik(g, x, y, s > 0 ? .62 - .5 * rnd() : PI - .62 + .5 * rnd(), 1.0 + .5 * rnd(), 5, 1.45, (i + j) % 3 ? YES : i % 2 ? YES2 : JAD, k * .85); } const [x, y] = f(1); dalcik(g, x, y, L[j][3] > 0 ? 1.0 : PI - 1.0, 1.2, 5, 1.4, YES2, k * .85); });
    for (const [x, h, r] of [[L[0][0] - 1.0, 1.4, .30], [L[L.length - 1][0] + .9, 1.0, .25]]) filizC(g, x, h, r, k, c); for (const [x, a] of [[-1.5, 2.5], [-.9, 2.0], [.9, 1.1], [1.6, .7], [0, 1.5]]) { const l = yaprakY(x, .1, a, .9, .12); sekil(g, l, { r: YES[1], k, c: YES[3], i: .03 }); } };
  /* bambu filizi: üst üste binen sivri kın yaprakları */
  function filizC(g, x, h, r, k, c) { const q = [['#e9c98a', '#b98a6c'], ['#f4dc9c', '#cfa06f'], ['#dcea8c', '#93b85c'], ['#c9ee80', '#6fb45c']]; for (let i = 3; i >= 0; i--) { const y = h * i * .20, R1 = r * (1 - i * .17), H = h * (.46 + (i === 3 ? .12 : 0)); sekil(g, egri([[x - R1, .05 + y, 1], [x - R1 * 1.05, y + H * .42], [x + (i % 2 ? .1 : -.1) * r, y + H, 1], [x + R1 * 1.05, y + H * .42], [x + R1, .05 + y, 1]]), { r: gec(g, x - r, 0, x + r, 0, q[i]), k, c, g: r * .22, ic: g => { for (const s of [-.4, 0, .4]) cz(g, yol(z => { z.moveTo(x + s * R1 * 1.5, y); z.quadraticCurveTo(x + s * R1 * 1.4, y + H * .5, x, y + H); }), .03, alf(c, .35)); } }); } }
  R.bambuA = [2, 9.6, 18.4, 38, kamisC([[-1.3, 14.4, .40, -1.5, 0], [1.4, 15.4, .42, 1.3, 1], [.1, 17.0, .46, -.3, 0]])];
  R.bambuB = [2, 8.4, 13.4, 38, kamisC([[-1.0, 11.4, .36, -1.4, 1], [.8, 12.0, .40, 1.2, 0]])];
  R.ip = [2, 12.6, 2.8, 30, g => { const P = []; for (let i = 0; i <= 12; i++) { const u = i / 6 - 1; P.push([u * 5.8, .34 + 1.75 * u * u]); } const e = egri(P, true); cz(g, e, .20, C3); cz(g, e, .085, '#ffd9a0'); }];
  R.filiz = [2, 3.2, 2.7, 46, g => { const k = .055, c = C3; leke(g, 0, .14, 1.3, .13, 0, 'rgba(24,70,70,.28)'); filizC(g, -.62, 1.7, .40, k, c); filizC(g, .66, 1.25, .32, k, c); filizC(g, .08, 2.35, .46, k, c); for (const [x, a] of [[-1.0, 2.4], [1.0, .75], [.5, 1.1]]) sekil(g, yaprakY(x, .08, a, .62, .10), { r: YES[1], k: k * .8, c: YES[3] }); }];
  R.tasFener = [2, 3.6, 4.9, 44, (g, rnd) => { // taş fener: sıcak ışıklı penceresi, yosunlu şapkası
    const k = .06, c = C3, T = ['#f2ecee', '#cfc6da', '#a79cc2']; leke(g, .1, .16, 1.4, .15, 0, 'rgba(24,70,70,.30)'); const b = (P, i) => sekil(g, egri(P.map(q => [q[0], q[1], 1])), { r: gec(g, -1, 0, 1, 0, T), k, c, g: .14, gr: '#4a3a98', i: .05 });
    b([[-1.0, .08], [-.86, .5], [.86, .5], [1.0, .08]]); b([[-.36, .5], [-.28, 1.75], [.28, 1.75], [.36, .5]]); b([[-.5, 1.72], [-.86, 2.15], [.86, 2.15], [.5, 1.72]]); b([[-.66, 2.15], [-.66, 3.1], [.66, 3.1], [.66, 2.15]]); sekil(g, el(0, 2.62, .36, .36), { r: gec(g, 0, 3, 0, 2.2, ['#fff6b4', '#ffbe58']), k, c }); 
    const s = egri([[-1.55, 3.28, 1], [-1.1, 3.30], [-.55, 3.85], [0, 4.1], [.55, 3.85], [1.1, 3.30], [1.55, 3.28, 1], [1.0, 3.02], [0, 2.95], [-1.0, 3.02]]); sekil(g, s, { r: gec(g, -1, 4, 1, 3, T), k, c, g: .15, gr: '#4a3a98', i: .06 }); const m = egri([[-1.0, 3.38], [-.5, 3.92], [0, 4.16], [.5, 3.92], [.86, 3.5], [.5, 3.5], [.2, 3.74], [-.15, 3.48], [-.5, 3.62], [-.8, 3.30]]); sekil(g, m, { r: gec(g, 0, 4.1, 0, 3.3, [YES2[0], YES[2]]), k, c, i: .04 }); sekil(g, egri([[0, 4.75, 1], [-.22, 4.4], [0, 4.1], [.22, 4.4]]), { r: T[1], k, c }); }];
  /* şakayık çalısı */
  function sakayik(g, x, y, r, T, k, c) { for (const [d, n, q] of [[.62, 7, .46], [.36, 5, .40]]) for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + d; const p = el(x + Math.cos(a) * r * d, y + Math.sin(a) * r * d * .9, r * q, r * q * .92, a); cz(g, p, k * 1.7, c); } for (const [d, n, q, f] of [[.62, 7, .46, 0], [.36, 5, .40, 1]]) for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + d, X = x + Math.cos(a) * r * d, Y = y + Math.sin(a) * r * d * .9, p = el(X, Y, r * q, r * q * .92, a); cz(g, p, k * .8, alf(c, .6)); g.fillStyle = gec(g, X, Y + r * q, X, Y - r * q, f ? [T[0], T[1]] : [T[1], T[2]]); g.fill(p); cz(g, yol(z => z.arc(X, Y, r * q * .72, a - .7, a + .5)), k * .7, 'rgba(255,255,255,.55)'); } sekil(g, el(x, y, r * .24, r * .22), { r: '#ffe07a', k: k * .7, c }); }
  R.cicek = [2, 4.2, 2.9, 48, (g, rnd) => { const k = .05, c = C3; leke(g, 0, .14, 1.7, .14, 0, 'rgba(24,70,70,.26)'); kume(g, [[-1.1, .75, .85, .62, 8, .7], [1.05, .72, .85, .60, 8, .7], [0, 1.05, 1.0, .80, 9, .8]], ['#c9f0a0', '#6fc486', '#37947c', YES[3]], k, rnd, 6); for (const [x, y, a] of [[-1.6, .7, 2.7], [1.6, .7, .45], [-.7, 1.7, 2.0], [.8, 1.65, 1.1]]) sekil(g, yaprakY(x, y, a, .55, .15), { r: YES[1], k, c: YES[3], i: .03 }); const A = [['#fff4ea', '#ffc9ae', '#f58f80'], ['#fffdf4', '#ffeed6', '#f4c4a8'], ['#ffd8c8', '#ff8f7c', '#dd5468']]; sakayik(g, -.98, 1.1, .56, A[2], k, c); sakayik(g, .98, 1.05, .52, A[1], k, c); sakayik(g, .02, 1.68, .66, A[0], k, c); }];
  R.kayaCik = [2, 3.4, 1.9, 46, g => { const k = .06, c = C3; leke(g, .1, .12, 1.55, .14, 0, 'rgba(24,70,70,.28)'); const t = (P, a, b) => sekil(g, egri(P), { r: gec(g, -1, 1.6, 1, 0, [a, b]), k, c, g: .26, gr: '#4a3a98', i: .1 }); t([[.2, .08, 1], [.35, .7], [.85, .98], [1.35, .7], [1.5, .08, 1]], '#dfe6ea', '#a3b2cc'); t([[-1.45, .08, 1], [-1.4, .9], [-.75, 1.5], [.1, 1.42], [.65, .8], [.72, .08, 1]], '#eef0ee', '#aebcd2'); sekil(g, egri([[-1.2, 1.15], [-.75, 1.58], [.1, 1.5], [.5, 1.08], [.2, 1.0], [0, 1.2], [-.3, .95], [-.6, 1.2], [-.95, .92]]), { r: gec(g, 0, 1.5, 0, .9, [YES2[0], YES[2]]), k, c }); }];
  R.ot = [2, 2.0, 1.1, 50, g => { [[2.6, .75], [.5, .75], [2.15, .95], [.98, .9], [1.57, 1.0]].forEach(([a, l], i) => sekil(g, yaprakY(0, .05, a, l, .10), { r: i % 2 ? YES[1] : YES2[0], k: .045, c: YES[3] })); }];
  R.minik = [2, 1.8, .9, 50, g => { [[-.45, .30], [.1, .42], [.55, .26]].forEach(([x, y], j) => { for (const s of [-1, 1]) sekil(g, yaprakY(x, y - .2, PI / 2 + s * 1.2, .32, .09), { r: YES[1], k: .035, c: YES[3] }); for (let i = 0; i < 5; i++) { const a = i * 1.257 + j; cz(g, el(x + Math.cos(a) * .12, y + Math.sin(a) * .10, .095, .085), .07, C3); } for (let i = 0; i < 5; i++) { const a = i * 1.257 + j; leke(g, x + Math.cos(a) * .12, y + Math.sin(a) * .10, .095, .085, 0, ['#fffaf0', '#ffc9b4', '#ffeec0'][j]); } leke(g, x, y, .06, .05, 0, '#ff9a4e'); }); }];

  /* ---- canlılar ---- */
  const KR = ['#6f6092', '#4b3e6c', '#30264c'], AK = ['#fffdf4', '#fbefe8', '#d8cbe6'], PC = C3;
  const tuyler = (g, L, r, w) => L.forEach(([x, y, l, a]) => cz(g, yol(q => { q.moveTo(x, y); q.quadraticCurveTo(x + Math.cos(a) * l * .5 + .06, y + Math.sin(a) * l * .5, x + Math.cos(a) * l, y + Math.sin(a) * l); }), w || .07, r));
  R.babaG = [3, 8.6, 6.4, 42, (g, rnd) => { // oturan baba panda: gövde ve bacaklar
    const k = .075, c = PC; leke(g, 0, .22, 4.0, .26, 0, 'rgba(24,70,70,.30)');
    const kl = (s) => egri([[s * 1.5, 4.9], [s * 2.7, 4.5], [s * 3.3, 3.2], [s * 3.0, 2.0], [s * 2.2, 1.9], [s * 1.7, 3.2]]);
    const p = egri([[-1.5, 5.6], [-2.7, 4.3], [-3.2, 2.5], [-2.8, .8], [-1.2, .15], [1.2, .15], [2.8, .8], [3.2, 2.5], [2.7, 4.3], [1.5, 5.6]]); sekil(g, p, { r: gec(g, -1, 5, 1, .2, AK), k, c, g: .5, gr: '#6a58a8', i: .12, ic: g => { g.fillStyle = gec(g, 0, 5.6, 0, 3.6, KR); g.fill(egri([[-4, 7], [4, 7], [3.6, 3.7], [2.4, 3.55], [1.4, 3.85], [0, 4.0], [-1.4, 3.85], [-2.4, 3.55], [-3.6, 3.7]])); const L = []; for (let i = 0; i < 26; i++) L.push([-2.2 + 4.4 * rnd(), .8 + 2.5 * rnd(), .35, -1.5]); tuyler(g, L, 'rgba(150,126,184,.30)'); } });
    for (const s of [-1, 1]) { sekil(g, egri([[s * 1.2, 1.6], [s * 2.6, 1.9], [s * 3.6, 1.3], [s * 3.5, .3], [s * 2.2, .08], [s * 1.1, .4]]), { r: gec(g, s * 2, 2, s * 2, 0, KR), k, c, g: .2, i: .07, ir: 'rgba(190,176,230,.5)' }); sekil(g, el(s * 3.05, 1.05, .98, 1.10, -s * .12), { r: gec(g, s * 3, 2.1, s * 3, 0, KR), k, c, g: .22, i: .08, ir: 'rgba(190,176,230,.55)' }); leke(g, s * 3.08, .88, .46, .40, 0, '#ffa9b4'); leke(g, s * 3.0, .98, .22, .12, 0, 'rgba(255,255,255,.45)'); for (const q of [-1, 0, 1]) leke(g, s * 3.08 + q * .42, 1.58 - Math.abs(q) * .14, .17, .19, 0, '#ffa9b4'); }
    sekil(g, kl(-1), { r: gec(g, -2.5, 4.8, -2.4, 2, KR), k, c, g: .24, i: .08, ir: 'rgba(190,176,230,.55)' }); }];
  R.babaB = [3, 7.6, 6.6, 42, (g, rnd) => { // başı: hasır şapkalı; boynu y=.6
    const k = .075, c = PC; for (const s of [-1, 1]) { sekil(g, el(s * 2.05, 3.75, .82, .82), { r: gec(g, s * 2, 4.6, s * 2, 3, KR), k, c, g: .2, i: .08, ir: 'rgba(190,176,230,.55)' }); leke(g, s * 2.0, 3.7, .44, .46, 0, '#d48fa8'); }
    const p = egri([[0, 4.35], [-1.7, 4.0], [-2.55, 2.7], [-2.75, 1.6], [-1.9, .55], [0, .15], [1.9, .55], [2.75, 1.6], [2.55, 2.7], [1.7, 4.0]]); sekil(g, p, { r: gec(g, -.6, 4.3, .6, .2, AK), k, c, g: .42, gr: '#6a58a8', i: .12, ic: g => { const L = []; for (let i = 0; i < 20; i++) L.push([-2.3 + 4.6 * rnd(), .6 + 1.4 * rnd(), .3, -1.5]); tuyler(g, L, 'rgba(150,126,184,.30)'); } });
    for (const s of [-1, 1]) { const y = egri([[s * .55, 2.95], [s * 1.15, 3.15], [s * 1.75, 2.6], [s * 1.95, 1.75], [s * 1.5, 1.35], [s * .85, 1.75], [s * .5, 2.4]]); g.fillStyle = gec(g, 0, 3.1, 0, 1.4, ['#584a80', '#30264c']); g.fill(y); goz(g, s * 1.10, 2.36, .47, ['#5a2a1e', '#c97a34', '#ffd89a'], .055, c, .10); leke(g, s * 2.05, 1.25, .40, .24, 0, 'rgba(255,130,140,.55)'); cz(g, egri([[s * .75, 3.42], [s * 1.12, 3.56], [s * 1.5, 3.42]], true), .15, '#4a3a68'); }
    leke(g, 0, 1.42, .92, .62, 0, 'rgba(255,255,250,.85)'); sekil(g, el(0, 1.80, .36, .25), { r: gec(g, 0, 2, 0, 1.6, ['#8c4460', '#4a1c34']), k: .05, c }); leke(g, -.10, 1.90, .13, .06, 0); cz(g, yol(q => { q.moveTo(0, 1.55); q.lineTo(0, 1.28); q.moveTo(-.62, 1.32); q.quadraticCurveTo(-.32, .98, 0, 1.26); q.quadraticCurveTo(.32, .98, .62, 1.32); }), .085, c);
    const sp = egri([[-3.35, 3.55, 1], [-1.6, 4.55], [-.35, 5.75], [0, 5.95], [.35, 5.75], [1.6, 4.55], [3.35, 3.55, 1], [1.8, 3.72], [0, 3.86], [-1.8, 3.72]]); sekil(g, sp, { r: gec(g, -2, 5.6, 2, 3.8, ['#fff0b0', '#f6cd78', '#d99a58']), k, c, g: .22, gr: '#8a3a5a', i: .10, ic: g => { for (let i = -7; i <= 7; i++) cz(g, yol(q => { q.moveTo(0, 6); q.quadraticCurveTo(i * .22, 4.7, i * .50, 3.4); }), .055, 'rgba(150,84,60,.40)'); for (const y of [4.15, 4.65, 5.15]) cz(g, egri([[-3, y - .55], [0, y], [3, y - .55]], true), .06, 'rgba(150,84,60,.38)'); } }); const ba = egri([[-3.2, 3.60], [-1.7, 3.95], [0, 4.08], [1.7, 3.95], [3.2, 3.60]], true); cz(g, ba, .16, '#f0655c'); }];
  R.babaK = [3, 6.6, 5.2, 42, g => { // sağ kolu ve bambusu; omuz (2.0, 2.6)
    const k = .075, c = PC; g.save(); g.translate(-1.15, 2.45); g.rotate(-.35); kamis(g, 0, -2.0, 3.9, .24, .1, YKS, .06, c, 4); g.restore(); dalcik(g, .55, 1.35, -.55, .7, 3, 1.05, YES, .05); dalcik(g, -.05, 1.0, -1.9, .5, 3, .9, YES2, .05);
    const p = egri([[2.6, 3.0], [2.2, 3.5], [1.2, 2.9], [-.2, 2.65], [-1.3, 2.85], [-1.75, 2.35], [-1.4, 1.75], [-.4, 1.55], [1.2, 1.4], [2.5, 1.7]]); sekil(g, p, { r: gec(g, 0, 3.2, 0, 1.4, KR), k, c, g: .22, i: .09, ir: 'rgba(190,176,230,.55)' }); for (const y of [2.05, 2.35]) cz(g, egri([[-1.72, y], [-1.45, y + .03], [-1.2, y]], true), .06, c); }];
  R.babaGK = [3, 3.6, 1.6, 42, g => { for (const s of [-1, 1]) { sekil(g, el(s * 1.10, .8, .50, .56), { r: gec(g, 0, 1.3, 0, .3, ['#8676b4', '#6a5a98']), k: .03, c: '#30264c' }); cz(g, egri([[s * 1.10 - .36, .72], [s * 1.10, .98], [s * 1.10 + .36, .72]], true), .11, C3); } }];
  R.tuGovde = [3, 8.4, 3.6, 32, g => { g.translate(0, 1.6); const k = .07, c = C2; // süzülen turna, sağa bakar
    for (const y of [-.02, -.20]) { const b = egri([[-1.5, y], [-2.7, y - .12], [-3.9, y - .05]], true); cz(g, b, .10 + k * 2, c); cz(g, b, .10, '#8a7aa8'); }
    const p = egri([[-2.1, .18], [-1.3, .52], [0, .60], [1.0, .42], [1.9, .50], [2.6, .92], [3.0, 1.10], [3.4, .92], [3.35, .62], [2.9, .58], [2.3, .28], [1.3, -.12], [.2, -.52], [-1.1, -.42]]); sekil(g, egri([[3.3, .92], [4.0, .70, 1], [3.3, .64]]), { r: '#ffb85e', k, c }); sekil(g, p, { r: gec(g, 0, .7, 0, -.5, ['#ffffff', '#fff6ee', '#d9d2ee']), k, c, g: .16, gr: '#6a58a8', i: .06, ic: g => { g.fillStyle = '#4b3e6c'; g.fill(egri([[1.2, .5], [2.2, .7], [2.75, .85], [2.6, .5], [1.8, 0], [1.2, -.2]])); leke(g, 3.02, 1.12, .24, .13, -.1, '#ff6f5c'); } }); leke(g, 3.05, .84, .085, .10, 0, MU); leke(g, 3.02, .88, .03, .035, 0); sekil(g, egri([[-1.3, .35], [-2.2, .30], [-2.7, .05, 1], [-2.1, -.10], [-1.3, -.2]]), { r: '#5a4a80', k: .05, c }); g.translate(0, -1.6); }];
  R.tuKanat = [3, 5.6, 4.4, 32, g => { const k = .07, c = C2, p = egri([[1.0, 0, 1], [1.15, 1.5], [.5, 3.2], [-.5, 4.2, 1], [-.85, 3.6], [-1.3, 3.5, 1], [-1.45, 2.9], [-1.9, 2.6, 1], [-1.85, 1.9], [-2.1, 1.4, 1], [-1.8, .7], [-1.4, 0, 1]]); sekil(g, p, { r: gec(g, 1, 0, -.6, 3.8, ['#ffffff', '#fff4ec', '#e6dcf4']), k, c, g: .16, gr: '#6a58a8', ic: g => { g.fillStyle = '#4b3e6c'; g.fill(egri([[.2, 4.4], [-.1, 3.2], [-.8, 2.4], [-1.2, 1.4], [-1.6, .9], [-3, 1], [-2.4, 3], [-1, 4.6]])); for (const q of [[-.5, 4.2], [-1.3, 3.5], [-1.9, 2.6], [-2.1, 1.4]]) cz(g, yol(z => { z.moveTo(.6, .8); z.quadraticCurveTo(q[0] * .3, q[1] * .7, q[0], q[1]); }), .06, 'rgba(120,96,160,.45)'); } }); }];
  /* kâğıt fener: tepesindeki halkadan asılı; T: renk */
  const fenerC = T => [3, 2.6, 4.2, 40, g => { const k = .065, c = C3; cz(g, yol(q => { q.moveTo(0, 4.1); q.lineTo(0, 3.4); }), .10, c); for (const x of [-.12, 0, .12]) cz(g, egri([[x * .4, .95], [x, .5], [x * 1.6, .10]], true), .07 + k, c); for (const x of [-.12, 0, .12]) cz(g, egri([[x * .4, .95], [x, .5], [x * 1.6, .12]], true), .07, T[3]); const p = egri([[-.42, 3.28], [-1.05, 2.75], [-1.12, 2.1], [-.98, 1.5], [-.42, 1.05], [.42, 1.05], [.98, 1.5], [1.12, 2.1], [1.05, 2.75], [.42, 3.28]]); sekil(g, p, { r: gec(g, -.9, 3, .9, 1.2, T), k, c, g: .20, gr: '#8a1f5c', i: .08, ic: g => { leke(g, 0, 2.1, .62, .75, 0, 'rgba(255,244,170,.62)'); for (const s of [-.68, -.26, .26, .68]) cz(g, yol(q => { q.moveTo(s * .45, 3.3); q.quadraticCurveTo(s * 1.55, 2.15, s * .45, 1.0); }), .055, alf(c, .32)); leke(g, -.55, 2.5, .10, .30, -.2, 'rgba(255,255,255,.8)'); } }); for (const [y, w] of [[3.18, .46], [.98, .46]]) sekil(g, yol(q => q.roundRect(-w, y, w * 2, .22, .08)), { r: gec(g, -w, 0, w, 0, ['#ffe48a', '#f0a848']), k: .05, c }); }];
  R.fenerM = fenerC(['#ffb08a', '#ff7a5e', '#e84f5a', '#ffd06a']); R.fenerS = fenerC(['#fff0a8', '#ffd05e', '#ff9f4a', '#ff7a5e']); R.fenerY = fenerC(['#d4f6c0', '#7fdcae', '#3fae98', '#ffd06a']);

  /* ================= yerleşim: [resim, x, z, boy çarpanı, sallanma, pus, ters] ================= */
  const SX = 22, h = z => z > 7 ? -(z - 7) * .035 : z > -10.6 ? 0 : z > -20 ? -.55 * yum(-10.6, -13, z) : -.55 + (-20 - z) * .075;       // zeminin yüksekliği
  const IPX = [-11.6, 46.4], IPY = 7.1;
  const BABA = [7.0, -11.4, .66];
  const YER = [
    ['dag1', -44, -88, 1.25, 0, .30], ['dag2', -12, -89, 1.15, 0, .42, 1], ['dag1', 10, -89, 1.0, 0, .34, 1], ['dag2', 58, -89, 1.05, 0, .48], ['dag1', 84, -88, 1.05, 0, .42], ['dag2', 108, -88, 1.2, 0, .40, 1], ['dag1', 140, -88, 1.3, 0, .32, 1],
    ['sis', -40, -86, 1.6, 0, 0], ['sis', 14, -86, 1.6, 0, 0], ['sis', 70, -86, 1.7, 0, 0], ['sis', 125, -86, 1.6, 0, 0],
    ['sirt', -56, -76, 1.05, 0, .30], ['sirt', -12, -77, .95, 0, .32, 1], ['sirt', 26, -76, .60, 0, .32], ['sirt', 60, -76, .72, 0, .38, 1], ['sirt', 98, -76, 1.0, 0, .36], ['sirt', 140, -76, 1.05, 0, .32, 1],
    ['pagoda', 31.5, -66, .92, 0, .18],
    ['agacC', -26, -46, 1.0, .004, .20], ['koru', -14, -50, 1.05, .0016, .24], ['koru', -2.5, -52, .92, .0016, .28, 1], ['agacS', 17.5, -50, .72, .004, .18], ['agacC', 46, -50, .70, .004, .24, 1], ['agacS', 60, -46, .78, .004, .22, 1], ['koru', 72, -49, 1.0, .0016, .26], ['koru', 86, -47, 1.05, .0016, .24, 1], ['agacC', 98, -44, 1.0, .004, .22],
    ['kopru', 25.8, -34, .84, 0, .10],
    ['koru', -19, -27, .95, .002, .10], ['koru', -7.5, -29, .80, .002, .13, 1], ['agacS', 2.6, -26, .72, .005, .08], ['agacS', 47, -28, .80, .005, .12, 1], ['koru', 56, -28, .92, .002, .12], ['koru', 68, -27, .95, .002, .12, 1], ['koru', -31, -26, 1.0, .002, .10, 1],
    ['cicek', 14.6, -20.5, .85, .02, .12], ['cicek', 29.5, -21, .8, .02, .18, 1], ['tasFener', 17.4, -21.5, .72, 0, .14], ['kayaCik', 34.5, -20.5, .9, 0, .16],
    ['bambuA', -14.8, -13, 1.0, .003, .02], ['bambuB', -8.4, -11.8, .92, .004, .03, 1], ['bambuA', -22, -11, 1.05, .003, .02, 1], ['cicek', -11.6, -8.4, 1.05, .02, .01], ['ip', IPX[0], -11.7, 1, 0, .02, 0, IPY], ['ip', IPX[1], -11.65, 1, 0, .03, 1, IPY], ['filiz', -6.4, -8.4, .95, .004, .02], ['tasFener', -4.0, -9.4, .80, 0, .04], ['cicek', -17.4, -8.2, 1.1, .02, .01, 1],
    ['filiz', 10.6, -10.6, .56, .004, .06], ['cicek', 3.7, -9.4, .62, .02, .04, 1], ['kayaCik', 2.2, -8.8, .66, 0, .05],
    ['filiz', 39.8, -8.6, .95, .004, .04], ['bambuB', 43.0, -11, .95, .004, .05], ['cicek', 45.6, -8.2, 1.05, .02, .03, 1], ['bambuA', 49.6, -11.6, 1.0, .003, .04, 1], ['tasFener', 53.4, -8.4, 1.0, 0, .03], ['bambuB', 57.4, -9.6, 1.05, .004, .03, 1], ['cicek', 61.6, -8.2, 1.1, .02, .03], ['bambuA', 66.6, -10, 1.05, .003, .03],
    /* ön süs: kameradan bakınca zemin çizgisini aşmayacak kadar alçak */
    ['ot', -4.4, 5.0, .42, .03, 0], ['minik', 1.6, 5.0, .55, 0, 0], ['ot', 4.6, 5.8, .50, .03, 0], ['kayaCik', 10.4, 6.4, .34, 0, 0], ['minik', 14.6, 6.4, .72, 0, 0], ['ot', 18.4, 6.0, .60, .03, 0, 1], ['cicek', 23.0, 7.4, .30, .03, 0], ['minik', 27.4, 6.6, .74, 0, 0, 1], ['ot', 31.4, 7.6, .62, .03, 0], ['kayaCik', 36.0, 6.6, .40, 0, 0, 1], ['minik', 40.0, 6.8, .8, 0, 0], ['filiz', 45.2, 7.4, .34, .01, 0], ['ot', 50, 6.4, .7, .03, 0], ['minik', -10.0, 5.6, .75, 0, 0], ['filiz', -14.6, 6.4, .42, .01, 0], ['cicek', 55, 6.6, .44, .03, 0],
    ['cicek', 6.6, 10.4, .32, .03, 0], ['ot', .4, 10.0, .6, .03, 0], ['minik', 12.6, 11.2, .8, 0, 0], ['filiz', 17.6, 11.4, .38, .01, 0, 1], ['ot', 24.6, 11.4, .8, .03, 0], ['minik', 30.4, 11.0, .9, 0, 0], ['cicek', 37.4, 11.2, .42, .03, 0, 1], ['kayaCik', 43.4, 11.6, .55, 0, 0], ['ot', 48, 11.4, .8, .03, 0], ['minik', -5.6, 9.6, .7, 0, 0],
    ['cicek', 4.0, 17.5, .52, .03, 0], ['filiz', 11.5, 18.5, .62, .01, 0, 1], ['kayaCik', 18.5, 17.5, .7, 0, 0], ['ot', 26, 19, 1.1, .03, 0, 1], ['cicek', 34, 18, .66, .03, 0], ['minik', -1.5, 16, 1.1, 0, 0], ['ot', 21.5, 22, 1.3, .03, 0], ['ot', 8.5, 23, 1.2, .03, 0], ['cicek', 14.5, 27, .7, .03, 0], ['minik', 30, 24, 1.4, 0, 0], ['filiz', 20, 31, .8, .01, 0], ['ot', 26, 30, 1.4, .03, 0], ['minik', 9, 32, 1.4, 0, 0], ['minik', 17, 38, 1.4, 0, 0], ['ot', 21, 42, 1.4, .03, 0], ['ot', 12, 44, 1.4, .03, 0], ['minik', 23, 50, 1.4, 0, 0]
  ];
  const BULUT = [ // [resim, x, y, z, çarpan, hız, pus, ters]
    ['bulut1', -50, 33, -92, 1.2, .30, .10], ['bulut2', -24, 29, -92, 1.1, .24, .2], ['bulut1', -2, 41, -92, 1.1, .34, .08, 1], ['bulut2', 22, 36, -92, 1.0, .26, .2, 1], ['bulut1', 58, 42, -92, 1.1, .30, .1, 1], ['bulut2', 74, 32, -92, 1.1, .28, .2, 1], ['bulut1', 96, 37, -92, 1.2, .32, .1],
    ['bulut1', -30, 54, -91, 1.4, .44, .06, 1], ['bulut2', 14, 57, -91, 1.6, .48, .06, 1], ['bulut1', 74, 62, -91, 1.5, .44, .06], ['bulut2', 40, 72, -91, 1.9, .5, .06], ['bulut2', -10, 78, -91, 2, .5, .06], ['bulut1', 100, 82, -91, 1.9, .5, .06]];

  const ORT = `precision highp float; uniform float uT,uSev; uniform vec3 uPus,uOrt;
    vec3 dit(){ return vec3((fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.); }
    float hs(float n){ return fract(sin(n*127.1)*43758.5453); } float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
    float gr(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
    float ke(float e,float d,float w){ return smoothstep(-w,w,d-e); }\n`;
  const FSH = {
    gok: `varying vec2 vP; void main(){ float y=vP.y; vec3 c=mix(vec3(1.,.80,.66),vec3(1.,.89,.75),smoothstep(0.,.24,y)); c=mix(c,vec3(.93,.95,.84),smoothstep(.20,.50,y)); c=mix(c,vec3(.68,.90,.84),smoothstep(.42,.86,y)); c=mix(c,vec3(.44,.77,.79),smoothstep(.80,1.45,y));
      vec2 q=(vP-vec2(-.20,.50))*vec2(1.,1.389); float r=length(q); for(float j=1.;j<4.;j++) c=mix(c,vec3(1.,.96,.84),(1.-smoothstep(.30+j*.115,.304+j*.115,r))*.16); // iri güneş ve yumuşak halkaları
      c=mix(c,vec3(1.,.90,.70),.45*exp(-r*r*4.)); vec3 g=mix(vec3(1.,.72,.60),vec3(1.,.93,.76),smoothstep(-.26,.26,q.y)); float n=gr(vec2(vP.x*3.,y*22.)); g=mix(g,vec3(1.,.96,.86),smoothstep(.55,.62,n)*.35); c=mix(c,g,smoothstep(.303,.297,r)*.95); c=mix(c,vec3(1.,.98,.90),smoothstep(.010,.004,abs(r-.300))*.6);
      vec2 b=vec2(vP.x*1.1-uT*.006,y*7.+vP.x*.5); float f=gr(b)*.6+gr(b*vec2(2.2,1.7)+5.)*.4; c=mix(c,vec3(1.,.95,.87),smoothstep(.60,.66,f)*smoothstep(.10,.3,y)*(1.-smoothstep(.9,1.3,y))*.55); gl_FragColor=vec4((c+dit())*uOrt,1.); }`,
    resim: `uniform sampler2D uTx; varying vec2 vU; varying vec3 vH; void main(){ vec4 t=texture2D(uTx,vU); if(t.a<.004) discard; float p=vH.x*(.72+.60*(1.-smoothstep(0.,.55,vH.y))); vec3 c=mix(t.rgb,uPus*t.a,min(p,.92)); gl_FragColor=vec4((c+dit()*t.a)*uOrt,t.a)*smoothstep(0.,1.,vH.z); }`,
    zemin: `varying vec3 vW;
      void main(){ float x=vW.x,z=vW.z; float w=max(fwidth(z),fwidth(x))*.8+1e-4;
        float e1=-9.4+.55*sin(x*.31)+.30*sin(x*.83+1.)-.30*abs(sin(x*1.15+.4));
        float cx=${SX}.+3.2*sin((z+43.)*.11)*smoothstep(-34.,-24.,z), cw=1.9+1.6*smoothstep(-34.,-14.,z), dk=abs(x-cx)-cw-.35*sin(z*.9+x*.4); dk=min(dk,(length(vec2((x-${SX}.-3.6)*.40,(z+34.)*.8))-3.7)); if(z<-41.) dk=9.;
        vec3 c;
        { // vadi: güneşli yumuşak kuşaklar
          float n=gr(vec2(x*.09,z*.17)), s=z*.30+1.1*sin(x*.08+z*.04)+n*1.4, f=fract(s*.5), fw=fwidth(s*.5)*.9+.03; vec3 a=vec3(.76,.90,.60), b=vec3(.60,.83,.60); c=mix(a,b,ke(.5,f,fw)*(1.-ke(.97,f,fw))); c=mix(c,vec3(.93,.95,.70),(1.-ke(.12,f,fw))*.75);
          float g=gr(vec2(x*.8,z*1.6)); c=mix(c,vec3(.47,.75,.58),ke(.74,g,.05)*.6); vec2 k=floor(vec2(x*1.1,z*1.7)); float r=h2(k); vec2 q=fract(vec2(x*1.1,z*1.7))-.5-(vec2(h2(k+3.),h2(k+7.))-.5)*.5; c=mix(c,r<.06?vec3(1.,.74,.64):vec3(1.,.95,.74),step(r,.12)*(1.-ke(.13,length(q*vec2(1.,.6)),w*1.4))); }
        { // dere
          vec2 q=vec2((x-cx)*.5,z*.32-uT*.45); float n=gr(q)+.35*gr(q*2.1+5.); float fw=fwidth(n)+.03; vec3 k=mix(vec3(.38,.78,.76),vec3(.56,.87,.82),ke(.62,n,fw)); k=mix(k,vec3(.86,.98,1.),ke(.98,n,fw)*.9); k=mix(k,vec3(.24,.62,.68),ke(-.62,dk,w)*.45); float dl=.14+.06*sin(x*1.7+uT*.9)+.05*sin(z*2.-uT); k=mix(k,vec3(.95,1.,1.),ke(-.38-dl,dk,w)*(1.-ke(-.22-dl*.6,dk,w)));
          c=mix(c,vec3(.99,.88,.72),1.-ke(.75+.2*sin(x*1.3+z),dk,w)); c=mix(c,k,1.-ke(0.,dk,w)); c=mix(c,vec3(.42,.40,.56),(1.-ke(max(.07,w*.8),abs(dk),w))*.65); c=mix(c,vec3(.52,.60,.44),(1.-ke(max(.04,w*.5),abs(dk-.75-.2*sin(x*1.3+z)),w))*.40); }
        { // yakın çayır: güneşli çim, kumlu patika, dinozor izleri
          vec3 k=mix(vec3(.47,.77,.52),vec3(.56,.83,.52),smoothstep(-9.,1.,z)); float n=gr(vec2(x*.20,z*.46)+gr(vec2(x*.5,z*1.1))*.8), n2=gr(vec2(x*.34+7.,z*.8+3.)); float fw=fwidth(n)+.02; k=mix(k,vec3(.37,.69,.49),ke(.62,n,fw)*.75); k=mix(k,vec3(.73,.91,.58),(1.-ke(.34,n,fw))*.80); k=mix(k,vec3(.30,.62,.47),ke(.80,n*.55+n2*.45,fw)*.6);
          { vec2 t=vec2(x*1.5,z*2.3), i=floor(t), f=fract(t)-.5; float r=h2(i); f-=vec2(h2(i+3.)-.5,h2(i+5.)-.5)*.5; float ot=step(.80,r)*(1.-ke(.035,abs(abs(f.x)-.10*(1.-f.y*-2.4)),w*1.5))*step(abs(f.y),.17); k=mix(k,vec3(.21,.51,.42),ot*.65); }
          float py=z-(.6+.9*sin(x*.16+.5)+.35*sin(x*.47)), pw=1.75+.28*sin(x*.9)+.22*(gr(vec2(x*1.4,z*1.4))-.5), pd=abs(py)-pw; vec3 to=mix(vec3(.97,.88,.76),vec3(.92,.80,.70),ke(.56,gr(vec2(x*.5,z*1.5)+3.),.04)); to=mix(to,vec3(1.,.95,.86),(1.-ke(.28,gr(vec2(x*.6+9.,z*1.8)),.04))*.8);
          { vec2 i=floor(vec2(x*1.2,z*2.)), f=fract(vec2(x*1.2,z*2.))-.5-(vec2(h2(i),h2(i+2.))-.5)*.4; float r=.10+.09*h2(i+8.), e=length(f*vec2(1.,.75))-r, v=step(.80,h2(i+4.)); to=mix(to,vec3(1.,.95,.82),v*(1.-ke(0.,e,w*1.5))); to=mix(to,vec3(.66,.50,.56),v*(1.-ke(.030,abs(e),w*1.5))*.7); }
          for(float j=0.;j<2.;j++){ float u=x/2.7+j*.5, i=floor(u); vec2 p=vec2((fract(u)-.5)*2.7+(hs(i+j*7.)-.5)*.3,py-(j*1.5-.75)-(hs(i*3.+j)-.5)*.25); float r=.88+.16*hs(i*5.+j), an=atan(p.y,p.x), d=length(p*vec2(.86,1.42))-r*(.80+.035*sin(an*3.+i)+.02*sin(an*5.+i*2.)); // yuvarlak basamak taşları
            vec3 ts=mix(vec3(.90,.90,.92),vec3(.80,.83,.88),hs(i*9.+j)); ts=mix(ts,vec3(.97,.97,.95),(1.-ke(.42,gr(p*2.1+i*5.),.05))*.7); ts=mix(ts,vec3(.62,.80,.64),ke(.64,gr(p*1.5+i*3.),.04)*.65); ts=mix(ts,vec3(1.),(1.-ke(.045,abs(d+.10),w))*step(p.y,-.05)*.55); to=mix(to,vec3(.70,.56,.60),(1.-ke(.10,d-.02*sin(an),w*1.5))*.55); to=mix(to,ts,1.-ke(0.,d,w)); to=mix(to,vec3(.36,.29,.50),(1.-ke(max(.032,w*.6),abs(d),w))*.75); }
          k=mix(k,vec3(.27,.58,.44),(1.-ke(.34+.12*sin(x*3.1+z),pd,w))*.75); k=mix(k,to,1.-ke(0.,pd,w)); k=mix(k,vec3(.42,.34,.46),(1.-ke(max(.045,w*.7),abs(pd),w))*.62);
          float o=z-e1; k=mix(k,vec3(.80,.94,.62),(1.-ke(.42,o,w))*.9); float ig=ke(0.,o,w); c=mix(mix(c,vec3(.16,.42,.42),(1.-smoothstep(0.,1.5,-o))*.55),k,ig); c=mix(c,vec3(.10,.27,.33),(1.-ke(max(.075,w*.8),abs(o),w))*.85); }
        c=mix(c,uPus,smoothstep(-12.,-90.,z)*.66); gl_FragColor=vec4((c+dit())*uOrt,1.); }`,
    canli: `uniform sampler2D uTx; varying vec2 vU; varying vec2 vS; void main(){ vec4 t=texture2D(uTx,vU); if(t.a<.004) discard; vec3 c=mix(t.rgb,uPus*t.a,vS.x); gl_FragColor=vec4((c+dit()*t.a)*uOrt,t.a)*vS.y; }`,
    ucusan: `varying vec2 vU; varying vec3 vA; void main(){ float e; vec3 c; if(vA.x>.45){ vec2 q=vU; e=abs(q.y)-.52*(1.-pow(abs(q.x),1.8)); c=vA.y<.30?vec3(1.,.78,.66):vA.y<.75?vec3(.62,.86,.46):vec3(.90,.90,.50); c=mix(c,c*.84,ke(0.,-q.y,.08)); float w=fwidth(e)*.8; c=mix(vec3(.36,.24,.46),c,1.-ke(-.17,e,w)); float a=1.-ke(0.,e,w); gl_FragColor=vec4(c*uOrt,1.)*a*vA.z; } else { float r=length(vU); float a=exp(-r*r*7.)*.5+(1.-ke(.22,r,.06)); gl_FragColor=vec4(vec3(1.,.97,.76)*uOrt,.35)*min(a,1.)*vA.z*.85; } }`
  };
  const VSH = {
    gok: 'varying vec2 vP; uniform vec2 uUfuk; void main(){ vP=vec2(position.x*uUfuk.y,(position.y-uUfuk.x)*.72); gl_Position=vec4(position.xy,.9999,1.); }',
    resim: `attribute vec4 aS; attribute vec4 aM; uniform vec4 uKut; uniform float uKutK; varying vec2 vU; varying vec3 vH; void main(){ vec3 p=position; float yk=p.y-aM.y; vH=vec3(aS.z,aM.w>0.?yk/aM.w:1.,1.);
      if(aS.w>0.){ float X=mod(aM.x+aS.w*uT+100.,230.)-100.; p.x+=X-aM.x; vH.z=smoothstep(-100.,-88.,X)*(1.-smoothstep(118.,130.,X)); p.y+=.35*sin(uT*.25+aS.y); }
      else { float s=aS.x*(1.+1.6*uSev); p.x+=s*pow(max(yk,0.),1.35)*(sin(uT*1.05+aS.y)+.35*sin(uT*2.3+aS.y*1.7)); if(aS.x>0.) p.y+=yk*uSev*.030*sin(uT*9.+aS.y); }
      vec2 sa=normalize(vec2(viewMatrix[0][0],viewMatrix[2][0])); p.xz+=(p.x-(aS.w>0.?aM.x+(p.x-position.x):aM.x))*(sa-vec2(1.,0.)); // levhalar kameraya döner
      if(aM.z>3.&&uKutK>0.){ vec4 q=projectionMatrix*modelViewMatrix*vec4(aM.xyz,1.); float w=abs(position.x-aM.x)*projectionMatrix[0][0]/q.w; q.xy/=q.w; float ic=smoothstep(-.05,-.02,min(q.x+w-uKut.x,uKut.y-q.x+w))*smoothstep(-.05,-.02,uKut.z-q.y); p=mix(p,aM.xyz,ic*uKutK); } // kutlama düğmelerinin altındaki süs küçülüp kalkar
      vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
    dunya: 'varying vec3 vW; void main(){ vW=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    canli: 'attribute vec2 aO; attribute vec2 aP; varying vec2 vU; varying vec2 vS; void main(){ vU=uv; vS=aP; vec3 p=position; p.y+=aO.y; p.xz+=aO.x*normalize(vec2(viewMatrix[0][0],viewMatrix[2][0])); gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }',
    ucusan: `attribute vec4 a; varying vec2 vU; varying vec3 vA; void main(){ vU=position.xy; bool y=a.w>.5; float h=.6+.6*a.x, X=mod(a.x*64.+uT*h,64.)-14., Y=y?14.2-mod(a.y*14.+uT*(.55+.4*a.x),14.):.8+a.y*12.+sin(uT*.6+a.z*20.), Z=-10.+a.z*7.; vA=vec3(a.w,fract(a.z*7.),smoothstep(-14.,-10.,X)*(1.-smoothstep(46.,50.,X))*(y?smoothstep(.2,1.2,Y)*(1.-smoothstep(13.,14.2,Y)):.45+.55*sin(uT*1.6+a.x*40.)));
      float q=uT*(.5+a.y)+a.z*9.; vec2 k=position.xy*(y?vec2(vA.y<.30?.17:.30,(vA.y<.30?.17:.12)*(.4+.6*abs(sin(q*1.3)))):vec2(.26)); if(y) k=mat2(cos(q),sin(q),-sin(q),cos(q))*k; gl_Position=projectionMatrix*modelViewMatrix*vec4(vec3(X,Y,Z)+vec3(k,0.),1.); }`
  };
  let S = null; // canlı durum (kurulunca dolar)

  function yerlestir(ad4, B) { // raf raf paketle: ad → {x,y,w,h}
    const L = ad4.map(a => ({ a, w: Math.ceil(R[a][1] * R[a][3]) + 6, h: Math.ceil(R[a][2] * R[a][3]) + 6 })).sort((a, b) => b.h - a.h), T = [], raf = [];
    L.forEach(o => { let r = raf.find(r => r.x + o.w <= B && o.h <= r.h); if (!r) { let s = T.findIndex(t => t + o.h <= B); if (s < 0) { T.push(0); s = T.length - 1; } r = { s, y: T[s], x: 0, h: o.h }; T[s] += o.h; raf.push(r); } o.s = r.s; o.x = r.x; o.y = r.y; r.x += o.w; }); return { L, n: T.length };
  }
  function kare(D, r, x, y, z, k, sal, faz, pus, hiz, ters) { const n = D.P.length / 3, w = r.bw * k * .5, H = r.bh * k; for (let j = 0; j < 4; j++) { const sx = j % 2, sy = j > 1; D.P.push(x + (sx ? w : -w), y + (sy ? H : 0), z); D.U.push((sx ? 1 : 0) !== (ters ? 1 : 0) ? r.u1 : r.u0, sy ? r.v1 : r.v0); D.S.push(sal, faz, pus, hiz); D.M.push(x, y, z, r.bh * k); } D.I.push(n, n + 1, n + 2, n + 2, n + 1, n + 3); }
  const bos = () => ({ P: [], U: [], S: [], M: [], I: [] }), F = (a, n) => new THREE.Float32BufferAttribute(a, n);
  const geoYap = D => { const g = new THREE.BufferGeometry(); g.setAttribute('position', F(D.P, 3)); g.setAttribute('uv', F(D.U, 2)); g.setAttribute('aS', F(D.S, 4)); g.setAttribute('aM', F(D.M, 4)); g.setIndex(D.I); return g; };
  /* canlı takımı: birkaç esneyen levha tek ağda; her kare yalnız konum yazılır (yeni nesne yok) */
  function takim(L, yerR) { // L: [[ad, nx, ny]…]
    let n = 0; const U = [], I = [], uye = L.map(([ad, nx, ny]) => { const r = yerR[ad], b = n, X = [], Y = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / ny; X.push((u - .5) * r.bw); Y.push(v * r.bh); U.push(kar(r.u0, r.u1, u), kar(r.v0, r.v1, v)); if (i && j) { const q = b + j * (nx + 1) + i; I.push(q - nx - 2, q - nx - 1, q - 1, q - 1, q - nx - 1, q); } n++; } return { ad, b, n: X.length, X, Y }; });
    const g = new THREE.BufferGeometry(), D = (s) => { const a = new THREE.BufferAttribute(new Float32Array(n * s), s); a.setUsage(THREE.DynamicDrawUsage); return a; }; g.setAttribute('position', D(3)); g.setAttribute('aO', D(2)); g.setAttribute('aP', D(2)); g.setAttribute('uv', F(U, 2)); g.setIndex(I); return { g, uye, p: g.attributes.position.array, o: g.attributes.aO.array, a: g.attributes.aP.array };
  }
  const O = [0, 0]; // bükme işlevlerinin çıkışı
  function yaz(T, i, x, y, z, sx, sy, pus, alfa, buk, k1, k2, k3) { const m = T.uye[i]; for (let j = 0; j < m.n; j++) { const q = m.b + j; O[0] = m.X[j]; O[1] = m.Y[j]; if (buk) buk(k1, k2, k3); T.p[q * 3] = x; T.p[q * 3 + 1] = y; T.p[q * 3 + 2] = z; T.o[q * 2] = O[0] * sx; T.o[q * 2 + 1] = O[1] * sy; T.a[q * 2] = pus; T.a[q * 2 + 1] = alfa; } }
  const bitir = T => { T.g.attributes.position.needsUpdate = T.g.attributes.aO.needsUpdate = T.g.attributes.aP.needsUpdate = true; };
  function dondur(cx, cy, a) { const x = O[0] - cx, y = O[1] - cy, c = Math.cos(a), s = Math.sin(a); O[0] = cx + x * c - y * s; O[1] = cy + x * s + y * c; }
  const bKanat = (s, e) => { O[1] *= s; O[0] += e * O[1]; }, bGovde = a => dondur(0, 1.6, a), bFener = a => dondur(0, 4.1, a), bSol = (e, d) => { O[1] *= 1 + e * yum(0, 5, O[1]); O[0] *= 1 + d * yum(0, 1.5, O[1]) * (1 - yum(2.5, 4.4, O[1])); }, bBas = (a, x) => { dondur(0, .5, a); O[0] += x * yum(.3, 2.4, O[1]); }, bGoz = (a, x) => { dondur(0, -1.06, a); O[0] += x * .9; }, bKol = (a, y) => { const w = 1 - yum(1.4, 2.3, O[0]) * .6; dondur(2.0, 2.6, a * w); O[1] += y; };

  async function kur(ctx) {
    ctx = ctx || MV.ctx; const grup = new THREE.Group(); grup.name = 'yer_bambu'; const at = [], u = { uT: { value: 0 }, uSev: { value: 0 }, uKut: { value: new THREE.Vector4() }, uKutK: { value: 0 }, uPus: { value: new THREE.Color() }, uOrt: MV.ortam && 0 ? MV.ortam : { value: new THREE.Color(1, 1, 1) }, uUfuk: { value: new THREE.Vector2(-.3, 1.3) } };
    u.uPus.value.setRGB(1, .925, .83, THREE.LinearSRGBColorSpace); S = { at, grup };
    const gerec = (v, f, ek, say) => { const m = new THREE.ShaderMaterial(Object.assign({ uniforms: Object.assign({}, u, ek || {}), vertexShader: 'uniform float uT,uSev;\n' + VSH[v], fragmentShader: ORT + FSH[f], depthTest: false, depthWrite: false, toneMapped: false }, say ? { blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor } : null)); at.push(m); return m; };
    let sira = 0; const ag = (g, m) => { const o = new THREE.Mesh(g, m); o.frustumCulled = false; o.renderOrder = SIRA + sira++; o.matrixAutoUpdate = false; at.push(g); grup.add(o); return o; };
    { const g = new THREE.BufferGeometry(); g.setAttribute('position', F([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); ag(g, gerec('gok', 'gok')); }
    /* resimler */
    const B = 1024, K = MV.pc ? 2 : 1, yerR = {}, sayfa = [], doku = [], katlar = [0, 1, 2, 3].map(k => Object.keys(R).filter(a => R[a][0] === k));
    for (const adlar of katlar) {
      const { L, n } = yerlestir(adlar, B), T = [], G = []; for (let i = 0; i < n; i++) { const c = document.createElement('canvas'); c.width = c.height = B * K; T.push(c); G.push(c.getContext('2d')); }
      for (const o of L) { const r = R[o.a], g = G[o.s], p = r[3] * K; g.save(); g.beginPath(); g.rect(o.x * K, o.y * K, o.w * K, o.h * K); g.clip(); g.setTransform(p, 0, 0, -p, (o.x + o.w / 2) * K, (o.y + o.h - 3) * K); r[4](g, MV.rasgele(o.a.length * 31 + o.a.charCodeAt(1))); g.restore(); yerR[o.a] = { s: sayfa.length + o.s, bw: (o.w - 2) / r[3], bh: (o.h - 4) / r[3], u0: (o.x + 1) / B, u1: (o.x + o.w - 1) / B, v0: 1 - (o.y + o.h - 3) / B, v1: 1 - (o.y + 1) / B }; await MV.nefes(); }
      for (const c of T) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.premultiplyAlpha = true; t.anisotropy = 4; t.onUpdate = () => { t.onUpdate = null; c.width = c.height = 1; }; if (ctx.cizici) ctx.cizici.initTexture(t); at.push(t); doku.push(t); sayfa.push(gerec('resim', 'resim', { uTx: { value: t } }, true)); await MV.nefes(0); }
    }
    /* durağan kareler: uzaktan yakına; aynı sayfadaki komşular tek ağda birleşir */
    let D = null, son = -1; const kapat = () => { if (D) { ag(geoYap(D), sayfa[son]); D = null; } son = -1; }, koy = (ad, f) => { const r = yerR[ad]; if (r.s !== son) { kapat(); son = r.s; } D = D || bos(); f(D, r); };
    BULUT.forEach((b, i) => koy(b[0], (D, r) => kare(D, r, b[1], b[2], b[3], b[4], 0, i * 1.7, b[6], b[5], b[7]))); kapat();
    const ara = (a, b) => YER.filter(q => q[2] >= a && q[2] < b).sort((a, b) => a[2] - b[2] || yerR[a[0]].s - yerR[b[0]].s).forEach(q => koy(q[0], (D, r) => kare(D, r, q[1], h(q[2]) - .1 + (q[7] || 0), q[2], q[3], q[4], q[1] * .7, q[5], 0, q[6]))), can = (L) => { kapat(); const T = takim(L, yerR); ag(T.g, gerec('canli', 'canli', { uTx: { value: doku[yerR[L[0][0]].s] } }, true)); return T; };
    ara(-99, -70); kapat();
    { const P = [], I = [], X = [-160, 220], Z = [120, 40, 7, 0, -10.6, -11.2, -11.8, -12.4, -13, -20, -45, -70, -120]; Z.forEach((z, i) => { X.forEach(x => P.push(x, h(z), z)); if (i) I.push(i * 2 - 2, i * 2 - 1, i * 2, i * 2, i * 2 - 1, i * 2 + 1); }); const g = new THREE.BufferGeometry(); g.setAttribute('position', F(P, 3)); g.setIndex(I); const m = gerec('dunya', 'zemin'); m.side = THREE.DoubleSide; S.zemin = ag(g, m); S.zemin.renderOrder = SIRA + .5; } // ova, dağların arkasında başlar
    const tu = [['tuKanat', 1, 3], ['tuGovde', 1, 1], ['tuKanat', 1, 3]], F3 = ['fenerM', 'fenerS', 'fenerY'], fe = n => Array.from({ length: n }, (_, i) => [F3[i % 3], 1, 2]);
    ara(-70, -64); const T1 = can([...fe(7), ...tu]); ara(-64, -23); const T2 = can([...tu, ...tu]); ara(-23, -10.9); const T3 = can([...fe(6), ['babaG', 1, 4], ['babaB', 4, 4], ['babaGK', 4, 1], ['babaK', 5, 3]]); ara(-10.9, 99); kapat();
    { const n = 26, P = [], A = [], I = [], r = MV.rasgele(9); for (let i = 0; i < n; i++) { const a = [r(), r(), r(), i % 3 ? 0 : 1], b = i * 4; for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { P.push(x, y, 0); A.push(...a); } I.push(b, b + 1, b + 2, b + 2, b + 1, b + 3); } const g = new THREE.BufferGeometry(); g.setAttribute('position', F(P, 3)); g.setAttribute('a', F(A, 4)); g.setIndex(I); const m = gerec('ucusan', 'ucusan', null, true); ag(g, m); }
    Object.assign(S, { u, T1, T2, T3, sev: 0, v: new THREE.Vector3(), hazir: true }); guncelle(0, 0); return grup;
  }
  /* turna: geniş yay çizerek süzülür, arada kanat çırpar */
  function turna(T, b, t, i, x0, x1, y, z, s, hz, pus) { const L = x1 - x0, x = x0 + ((t * hz + i * L * .37 + L * .30) % L), g = yum(x0, x0 + 6, x) * (1 - yum(x1 - 6, x1, x)), ci = yum(.0, .4, Math.sin(t * .45 + i * 2)), k = kar(.80 + .06 * Math.sin(t * 1.4 + i), .55 + .42 * Math.sin(t * 5 + i), ci), Y = y + 1.1 * Math.sin(t * .4 + i * 2) + ci * .22 * Math.sin(t * 5 + i + 2), a = .08 * Math.cos(t * .4 + i * 2); yaz(T, b, x + .55 * s, Y + 1.7 * s, z, s * .84, s * .84, pus + .14, g, bKanat, k * .92, -.10 - (1 - k) * .7); yaz(T, b + 1, x, Y, z, s, s, pus, g, bGovde, a); yaz(T, b + 2, x + .05 * s, Y + 1.6 * s, z, s, s, pus, g, bKanat, k, .02 - (1 - k) * .7); }
  function guncelle(dt, t) {
    if (!S || !S.hazir) return; const u = S.u, k = MV.ctx && MV.ctx.kamera; u.uT.value = t; { const q = MV.dugmeKutu; if (q) { u.uKut.value.set(q.x0, q.x1, q.y1, 0); u.uKutK.value = q.k; } } S.sev = Math.max(0, S.sev - dt * .4); const sev = u.uSev.value = yum(0, .5, S.sev); S.ft = (S.ft || 0) + dt * (1 + 1.6 * sev);
    if (k) { S.v.set(k.position.x, 5.5, -90).project(k); u.uUfuk.value.set(kis(S.v.y, -1, 1), k.aspect || 1.33); }                                     // ufkun ekrandaki yeri
    { const T = S.T1; for (let i = 0; i < 7; i++) { const p = (S.ft * .016 + i * .143 + .05 * Math.sin(i * 5)) % 1, s = .62 + .26 * ((i * 3) % 4) / 3, x = 20 + ((i * 17) % 41) + 1.6 * Math.sin(t * .22 + i * 2) + p * 5 + (i % 2 ? -26 : 0), y = 5 + p * 48; yaz(T, i, x, y, -63, s, s, .12 + .20 * p, yum(0, .10, p) * (1 - yum(.80, 1, p)), bFener, .09 * Math.sin(t * .9 + i)); } turna(T, 7, t, 0, -30, 100, 31, -62, .80, 1.6, .20); bitir(T); }
    { const T = S.T2; turna(T, 0, t, 1, -26, 62, 17.5, -30, .74, 2.0, .05); turna(T, 3, t, 1.16, -26, 62, 19.6, -31, .60, 2.0, .08); bitir(T); }
    { const T = S.T3; for (let i = 0; i < 6; i++) { const sg = i > 2, q = (i % 3 - 1) * .52, x = (sg ? IPX[1] : IPX[0]) + q * 5.6, y = IPY + (.34 + 1.75 * q * q) * 1 - 4.1 * .62; yaz(T, i, x, y, -11.6, .62, .62, .02, 1, bFener, (.07 + .12 * sev) * Math.sin(t * (1.1 + 1.5 * sev) + i * 1.3)); }
      const [x, z, s] = BABA, y = h(z) - .1, ye = yum(-.35, .1, Math.sin(t * .42)) * (1 - sev), ci = Math.sin(t * 7.5) * ye, zp = sev * .30 * Math.abs(Math.sin(t * 7)), n = .012 * Math.sin(t * 1.7), kp = t % 4.7 < .16 || (sev > .5 && Math.sin(t * 2) > .2) || Math.sin(t * .42) > .86 ? 1 : 0, a = .05 * Math.sin(t * .6) + .10 * sev * Math.sin(t * 7), bx = .10 * Math.sin(t * .37 + 1), hy = y + (4.55 + n * 5 + .035 * ci) * s + zp;
      yaz(T, 6, x, y + zp * .6, z, s, s, .08, 1, bSol, n, n * 1.4); yaz(T, 7, x, hy, z, s, s, .08, 1, bBas, a, bx); yaz(T, 8, x, hy + 1.56 * s, z, s * kp, s * kp, .08, 1, bGoz, a, bx); yaz(T, 9, x + .3 * s, y + (1.62 + n * 4) * s + zp, z, s, s, .08, 1, bKol, .16 * (1 - ye) + .035 * ci + .18 * sev * Math.sin(t * 7 + 1), 0); bitir(T); }
  }
  const sevin = g => { if (S && S.hazir) S.sev = Math.max(S.sev, g); };
  MV.on('kurtuldu', () => sevin(2.4)); MV.on('dunyaBitti', () => sevin(4)); MV.on('pop', () => sevin(.8));
  (MV.yer = MV.yer || {}).bambu = {
    kur, guncelle, isik: { ortam: '#fff8f0', golge: ['#2f6a62', .34], pus: '#ffeed6' },
    birak() { if (!S) return; if (S.grup.parent) S.grup.parent.remove(S.grup); S.at.forEach(o => o.dispose()); S = null; }
  };
})();
