/* Dünya 17 (guz) düzeneklerinin fiziği: kutuk, palamut. Belirlenimci; Pırıl uçmazken kendiliğinden bir şey oynatmaz. Görünüşü gor17.js yalnız okur. Sahibi: bolum17.
   kutuk {x,y,a, x2,y2,a2, r:1.35, kiv} — iki ağzın ortası ve ağızların baktığı yön (dışarı). Gövde kavisli ve katıdır; ağızdan giren aynı hızla öbür ağızdan çıkar, iki yönlü.
     o.yol [[x,y]…] orta çizgi (ağızdan ağza), o.boy uzunluğu · o.durum 0 boş, 1 içinde · o.ic 0..1 ilerleme (hep birinci ağızdan ikinciye ölçülür) · o.yon 1/-1 · o.gizle: Pırıl içeride, görünmez. ne:'gir','cik'
   palamut {x,y, n:3, w:4.6, yon:1, it:1.6, govde} — dalın ortası x,y; ağacın gövdesi dalın `yon` yanında (1 sağ, -1 sol), yerden dala kadar katıdır (govde:false → ağaç geride büyür, gövdesine çarpılmaz). Gövdeye, dala ya da yaprağa değince palamutlar sırayla düşer.
     o.durum 0 bekler, 1 sarsıldı · o.sure sarsılalı geçen süre · o.top[i] = {g, dustu, ax, ay (asılı yeri)} · o.gx gövdenin x'i. ne:'sars','dus' */
(function () {
  'use strict';
  const EK = MV.DUZ = MV.DUZ || {}, RAD = Math.PI / 180, R = .95, { Govde } = MV.Kati;

  /* ---------- KÜTÜK ---------- */
  const NP = 40;
  function yolKur(v) {
    const m = Math.hypot(v.x2 - v.x, v.y2 - v.y), k = v.kiv || Math.max(1.8, m * .42), c1 = Math.cos(v.a * RAD), s1 = Math.sin(v.a * RAD), c2 = Math.cos(v.a2 * RAD), s2 = Math.sin(v.a2 * RAD), B = [[v.x, v.y], [v.x - c1 * k, v.y - s1 * k], [v.x2 - c2 * k, v.y2 - s2 * k], [v.x2, v.y2]], ham = [], P = [], U = [0];
    for (let i = 0; i <= 160; i++) { const t = i / 160, q = 1 - t, a = q * q * q, b = 3 * q * q * t, c = 3 * q * t * t, d = t * t * t; ham.push([a * B[0][0] + b * B[1][0] + c * B[2][0] + d * B[3][0], a * B[0][1] + b * B[1][1] + c * B[2][1] + d * B[3][1]]); if (i) U.push(U[i - 1] + Math.hypot(ham[i][0] - ham[i - 1][0], ham[i][1] - ham[i - 1][1])); }
    const boy = U[160]; let j = 0; for (let i = 0; i <= NP; i++) { const s = boy * i / NP; while (j < 159 && U[j + 1] < s) j++; const f = (s - U[j]) / (U[j + 1] - U[j] || 1); P.push([ham[j][0] + (ham[j + 1][0] - ham[j][0]) * f, ham[j][1] + (ham[j + 1][1] - ham[j][1]) * f]); }
    return { P, boy };
  }
  MV.kutukYolu = yolKur; // görünüş aynı çizgiyi kullanır
  const nokta = (o, q, c) => { const f = Math.max(0, Math.min(1, q)) * NP, i = Math.min(NP - 1, Math.floor(f)), a = o.yol[i], b = o.yol[i + 1]; c.x = a[0] + (b[0] - a[0]) * (f - i); c.y = a[1] + (b[1] - a[1]) * (f - i); return c; }, uc = { x: 0, y: 0 };

  EK.kutuk = {
    kur(D, o, d) {
      d.r = d.r || 1.35; if (d.a === undefined) d.a = 180; if (d.a2 === undefined) d.a2 = 0; const y = yolKur(d); o.yol = y.P; o.boy = y.boy; o.durum = 0; o.ic = 0; o.yon = 1; o.gizle = false; o.bekle = 0; o.kim = null; o.grup = ++D.grupNo;
      /* gövde: kavis boyunca bitişik dörtgenler; ağızlar .45 içeriden başlar (ağza giren Pırıl duvara değmez) */
      const n = Math.max(3, Math.ceil(y.boy / 1.3)), G = [], K = []; for (let i = 0; i <= n; i++) { const s = (.45 + (y.boy - .9) * i / n) / y.boy, a = nokta(o, s - .01, {}), b = nokta(o, s + .01, {}), l = Math.hypot(b.x - a.x, b.y - a.y) || 1, nx = -(b.y - a.y) / l, ny = (b.x - a.x) / l, c = nokta(o, s, {}); K.push([[c.x + nx * d.r, c.y + ny * d.r], [c.x - nx * d.r, c.y - ny * d.r]]); }
      for (let i = 0; i < n; i++) G.push({ v: [K[i][1], K[i + 1][1], K[i + 1][0], K[i][0]] });
      const g = new Govde({ parca: G, sabit: true, sur: .6, grup: o.grup, mv: { tur: 'duzenek', o } }); g.git(g.kx, g.ky); o.g = D.koy(g);
      o.kutu = []; for (let i = 0; i < 6; i++) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (let j = 0; j <= 4; j++) { const p = nokta(o, (i + j / 4) / 6, uc); x0 = Math.min(x0, p.x - d.r); x1 = Math.max(x1, p.x + d.r); y0 = Math.min(y0, p.y - d.r); y1 = Math.max(y1, p.y + d.r); } o.kutu.push([x0, x1, Math.max(0, y0), y1]); }
    },
    agiz(g, x, y, a, r) { const c = Math.cos(a * RAD), s = Math.sin(a * RAD), X = g.x - x, Y = g.y - y, u = X * c + Y * s; return u < R + .12 && u > -1 && Math.abs(-X * s + Y * c) < r * .92 && g.vx * c + g.vy * s < -.5; },
    adim(D, o, u, DT) {
      const v = o.v; if (o.bekle > 0) o.bekle -= DT; if (u !== o.kim) { o.kim = u; o.durum = 0; o.gizle = false; o.bekle = 0; } if (!u) return; const g = u.g;
      if (o.durum === 1) {
        const q0 = o.gec; o.gec = Math.min(1, o.gec + o.vv * DT / o.boy); o.ic = o.yon > 0 ? o.gec : 1 - o.gec; const p = nokta(o, o.ic, uc), k = Math.min(1, o.gec * o.boy / 1.2), x = p.x + o.sx * (1 - k), y = p.y + o.sy * (1 - k); g.fx = 0; g.fy = g.m * D.e.g; if (o.gec < 1) { g.git(x, y); g.vx = g.vy = 0; g.w = -o.vv * .6 * (o.yon || 1); o.gizle = o.gec * o.boy > .9 && (1 - q0) * o.boy > .9; return; }
        const a = (o.yon > 0 ? v.a2 : v.a) * RAD, c = Math.cos(a), s = Math.sin(a); o.durum = 0; o.gizle = false; o.bekle = .6; o.cikan = u; g.git(p.x + c * .15, p.y + s * .15); g.vx = c * o.v1; g.vy = s * o.v1; g.w = 0; D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'cik', x: p.x, y: p.y, a: a / RAD, agiz: o.yon > 0 ? 1 : 0 }); return;
      }
      if (o.cikan === u) { const p = o.yol[o.yon > 0 ? NP : 0]; if (Math.hypot(g.x - p[0], g.y - p[1]) > R + .7) { g.grup = 0; o.cikan = null; } }
      if (o.bekle > 0) return; const A = EK.kutuk.agiz, b = A(g, v.x, v.y, v.a, v.r) ? 1 : A(g, v.x2, v.y2, v.a2, v.r) ? -1 : 0; if (!b) return;
      const p = b > 0 ? o.yol[0] : o.yol[NP], h = g.hiz(); o.durum = 1; o.yon = b; o.gec = 0; o.ic = b > 0 ? 0 : 1; o.v1 = Math.max(9, h); o.vv = Math.max(13, h); o.sx = g.x - p[0]; o.sy = g.y - p[1]; g.grup = o.grup; o.vuruldu = D.t; D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'gir', x: p[0], y: p[1], agiz: b > 0 ? 0 : 1 });
    }
  };

  /* ---------- PALAMUT ---------- */
  const TR = .66;
  EK.palamut = {
    kur(D, o, d, yer, kutu) {
      d.n = d.n || 3; d.w = d.w || 4.6; d.yon = d.yon || 1; if (d.it === undefined) d.it = 1.6; o.durum = 0; o.sure = 0; o.top = []; o.yonu = 1; o.gx = d.x + d.yon * (d.w / 2 + .35); const s = { sabit: true, sur: .6, mv: { tur: 'duzenek', o } };
      o.g = D.koy(new Govde(Object.assign({ parca: [kutu(d.w, .5)], x: d.x, y: d.y }, s))); o.gg = d.govde === false ? null : D.koy(new Govde(Object.assign({ parca: [kutu(1, d.y + .6)], x: o.gx, y: (d.y + .6) / 2 }, s)));
      const ara = Math.min(1.5, (d.w - 1) / Math.max(1, d.n - 1)), x0 = d.x - d.yon * .35 - ara * (d.n - 1) / 2; // gövdeye en uzaktaki en önce düşer
      for (let i = 0; i < d.n; i++) { const x = x0 + ara * (d.yon > 0 ? i : d.n - 1 - i), y = d.y - .25 - .35 - TR, g = new Govde({ parca: [{ r: TR }], x, y, yog: 2.7, sur: .7, zip: .12, hava: .02, donSon: .35, sabit: true, mv: { tur: 'duzenek', o } }); g.ti1 = 1 / (g.m * TR * TR / 2); D.koy(g); o.top.push({ g, dustu: false, var: true, ax: x, ay: y }); }
      o.kutu = [[d.x - d.w / 2 - .6, d.x + d.w / 2 + .6, d.y - 1.7, d.y + 2.6], [o.gx - .7, o.gx + .7, 0, d.y + .6]];
    },
    sars(D, o, yon, x, y) { if (o.durum || D.oturuyor || !D.atisSay) return; o.durum = 1; o.sure = 0; o.yonu = yon || 1; o.vuruldu = D.t; D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'sars', x, y }); },
    carp(D, o, k, d, g) { const b = k.A === g ? k.B : k.A;
      if (d.tur === 'blok' && d.o.canli && d.o.can < Infinity && k.vn > 5) { const t = o.top.find(q => q.g === b); if (t && t.dustu) { d.o.can -= k.vn * 1.1; if (d.o.can <= 0) { D.kirilacak(d.o, k, false); b.vx += (t.vx0 - b.vx) * .7; b.vy += (t.vy0 - b.vy) * .7; } } } // iri palamut tahtayı deler, hızının çoğunu korur
      const asili = d.tur === 'piril' && o.top.some(t => t.g === b && !t.dustu); // asılı palamuta değmek de sarsar
      if (b !== o.g && b !== o.gg && !asili || d.tur === 'duzenek' && d.o === o) return; if (d.tur === 'piril' ? k.vn > .8 : k.g > 1.2) EK.palamut.sars(D, o, Math.sign(k.A === g ? g.vx || 1 : g.vx || 1), k.x, k.y); },
    adim(D, o, u, DT) {
      const v = o.v; if (!o.durum) { if (!u) return; const X = (u.g.x - v.x) / (v.w / 2 + .7), Y = (u.g.y - v.y - 1.2) / 1.35; if (X * X + Y * Y < 1) EK.palamut.sars(D, o, Math.sign(u.g.vx), u.g.x, u.g.y); return; }
      o.sure += DT; const bit = !u, s = D.bos, sn = bit ? Math.max(0, Math.min(1, (s - 1.5) / 1.5)) * 2.2 : 0; let h = 0;
      for (let i = 0; i < o.top.length; i++) {
        const t = o.top[i], g = t.g; if (!t.var) continue;
        if (!t.dustu) { h = 9; if (o.sure < .2 + i * .17) continue; t.dustu = true; g.sabit = false; g.tm = 1 / g.m; g.ti = g.ti1; g.vx = o.yonu * v.it; g.vy = -1; g.w = -o.yonu * v.it; g.uyan(); D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'dus', x: g.x, y: g.y, no: i }); continue; }
        if (g.x > 75 || g.x < -20) { t.var = false; D.cikar(g); continue; }
        if (g.uyku) continue; t.vx0 = g.vx; t.vy0 = g.vy; if (sn) { const k = 1 / (1 + sn * DT); g.vx *= k; g.w *= k; }
        const p = D.bx - 3.2; if (g.x > p && g.x < p + 7 && g.vx > 0 && g.y0 < 2.5) g.fx -= g.vx * g.m * 9; // piknik önündeki yumuşak çim
        h = Math.max(h, g.hiz());
      }
      if (bit && s < 5) { if (h > .35) D.durgun = 0; if (h > .12) D.dinT = 0; }
    }
  };
})();
