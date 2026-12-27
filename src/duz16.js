/* Safari düzenekleri (fizik): sarmasik (tutunup sallanılan asma) ve hortum (su fışkırtan gülen fil). Belirlenimci; Pırıl uçmazken kendiliğinden bir şey oynatmaz. Görünüşleri gor16.js. Sahibi: bolum16.
   sarmasik {x,y (bağlandığı dal), boy, yon:1, aci:52 (bıraktığı açı), guc:16}: o.durum 0 bekler / 1 tuttu / 2 bıraktı, o.th asmanın açısı (rad, yon tarafı artı). Bir uçuşta bir kez tutar; hangi hızla gelinirse gelinsin hep aynı yerden aynı hızla bırakır.
   hortum {x,y (gövde ortası), a (suyun açısı), guc, sure, boy (suyun erimi), w:5.6, yon:1}: o.durum 0 bekler / 1 dolar / 2 fışkırtır, o.gecen durumun süresi, o.guc 0..1, o.menzil suyun şu an ulaştığı uzaklık (sabit taş ya da kapalı kapı suyu keser), o.mx,o.my hortumun ucu. Bir uçuşta bir kez. */
(function () {
  'use strict';
  const EK = MV.DUZ = MV.DUZ || {}, RAD = Math.PI / 180, R = .95, yum = q => q * q * (3 - 2 * q);

  const ONE = 18 * RAD, GERI = -40 * RAD, T1 = .2, T2 = .5;
  EK.sarmasik = {
    kur(D, o, d) { d.boy = d.boy || 4; d.yon = d.yon || 1; d.aci = d.aci || 52; d.guc = d.guc || 16; o.durum = 0; o.th = 0; o.son = -1; o.gecen = 0; },
    adim(D, o, u, DT) {
      const v = o.v; if (o.durum === 1 && !u) { o.durum = 0; o.th = 0; }
      if (!u) { if (o.durum === 2) o.durum = 0; return; } const g = u.g;
      if (o.durum === 1) {
        const B = v.aci * RAD, T3 = 2 * (B - GERI) * v.boy / v.guc; o.gecen += DT; let t = o.gecen;
        if (t < T1) o.th = o.th0 + (o.on - o.th0) * yum(t / T1); else if ((t -= T1) < T2) o.th = o.on + (GERI - o.on) * yum(t / T2); else { t = Math.min(1, (t - T2) / T3); o.th = GERI + (B - GERI) * t * t; }
        const L = o.l0 + (v.boy - o.l0) * yum(Math.min(1, o.gecen / .35)), s = Math.sin(o.th), c = Math.cos(o.th), x = v.x + v.yon * s * L, y = v.y - c * L;
        if (o.gecen >= T1 + T2 + T3) { o.durum = 2; g.git(x, y); g.vx = v.yon * c * v.guc; g.vy = s * v.guc; g.w = -v.yon * 2; D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'birak', x, y }); return; }
        g.vx = (x - g.x) / DT; g.vy = (y - g.y) / DT; const h = Math.hypot(g.vx, g.vy); if (h > 24) { g.vx *= 24 / h; g.vy *= 24 / h; } g.git(x, y); g.fx = 0; g.fy = g.m * D.e.g; g.w = 0; D.ucusT -= DT * .5; /* sallanırken uçuş süresi yarım sayılır */ return;
      }
      if (o.son === D.atisSay) return;
      const X = g.x - v.x, Y = v.y - g.y, yk = Math.max(.6, Math.min(v.boy, Y)); if (Math.hypot(X, Y - yk) > R + .3) return;
      o.son = D.atisSay; o.durum = 1; o.gecen = 0; o.l0 = Math.max(1, Math.hypot(X, Y)); o.th0 = Math.atan2(X * v.yon, Y); o.on = Math.max(ONE, o.th0 + .1); D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'tut', x: g.x, y: g.y });
    }
  };

  /* ışının (x,y)+(c,s)·t dışbükey parçaya girdiği uzaklık; değmiyorsa sonsuz */
  function giris(p, x, y, c, s) {
    if (p.r) { const dx = p.wx - x, dy = p.wy - y, b = dx * c + dy * s, q = p.r * p.r - (dx * dx + dy * dy - b * b); return q < 0 || b < 0 ? 1e9 : Math.max(0, b - Math.sqrt(q)); }
    let a = 0, b = 1e9; for (let i = 0; i < p.n; i++) { const nx = p.nn[i * 2], ny = p.nn[i * 2 + 1], u = nx * (x - p.v[i * 2]) + ny * (y - p.v[i * 2 + 1]), w = nx * c + ny * s; if (Math.abs(w) < 1e-9) { if (u > 0) return 1e9; } else { const t = -u / w; if (w < 0) a = Math.max(a, t); else b = Math.min(b, t); if (a > b) return 1e9; } } return a;
  }
  const DOL = .4, SU = 1.5, KOSE = [[-.90, -1], [.62, -1], [.78, -.1], [.80, .42], [.52, .88], [-.1, .84], [-.66, .72], [-.94, .22]];
  EK.hortum = {
    kur(D, o, d, yer, kutu, cokgen) {
      d.w = d.w || 5.6; d.h = d.w * .8; if (d.y === undefined) d.y = d.h / 2; d.a = d.a || 0; d.guc = d.guc || 46; d.sure = d.sure || 1.4; d.boy = d.boy || 11; d.yon = d.yon || 1;
      const k = d.w / 5.6, a = d.a; let P = KOSE.map(q => [q[0] * d.w / 2 * d.yon * .9, q[1] * d.h / 2]); if (d.yon < 0) P.reverse(); d.a = 0; yer(cokgen(P), { sur: .35, zip: .3 }); d.a = a;
      o.c = Math.cos(a * RAD) * d.yon; o.s = Math.sin(a * RAD); o.mx = d.x + d.yon * 2.95 * k + o.c * .62 * k; o.my = d.y + .15 * k + o.s * .62 * k; o.durum = 0; o.guc = 0; o.gecen = 0; o.son = -1; o.menzil = 0;
    },
    carp(D, o, k, d) {
      if (o.durum || o.son === D.atisSay || !D.atisSay || d.tur !== 'piril' || k.vn < .6) return;
      o.durum = 1; o.gecen = 0; o.son = D.atisSay; o.vuruldu = D.t; D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'dolu', x: o.v.x, y: o.v.y + o.v.h / 2 });
    },
    adim(D, o, u, DT) {
      if (!o.durum) return; const v = o.v, c = o.c, s = o.s; o.gecen += DT; D.durgun = D.dinT = 0;
      if (o.durum === 1) { if (o.gecen < DOL) return; o.durum = 2; o.gecen = 0; o.menzil = 0; D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'fiskir', x: o.mx, y: o.my }); }
      if (o.gecen >= v.sure) { o.durum = 0; o.guc = 0; o.menzil = 0; return; }
      o.guc = Math.min(1, o.gecen / .12, (v.sure - o.gecen) / .25);
      let en = v.boy; for (const g of D.e.G) if (g.sabit && g !== o.g && g.mv && g.mv.tur !== 'zemin') for (const p of g.parca) { const t = giris(p, o.mx, o.my, c, s); if (t < en) en = t; }
      o.menzil = Math.min(en, o.menzil + 26 * DT);
      let islak = null; for (const g of D.e.G) {
        if (g.sabit) continue; const X = (g.x0 + g.x1) / 2 - o.mx, Y = (g.y0 + g.y1) / 2 - o.my, ex = (g.x1 - g.x0) / 2, ey = (g.y1 - g.y0) / 2, b = X * c + Y * s, n = -X * s + Y * c, eb = Math.abs(c) * ex + Math.abs(s) * ey, en2 = Math.abs(s) * ex + Math.abs(c) * ey;
        if (b < -.2 || b - eb > o.menzil) continue; const p = Math.max(-SU / 2, n - en2), q = Math.min(SU / 2, n + en2); if (p >= q) continue;
        const pay = Math.min(1, (q - p) / Math.min(SU, en2 * 2)), uz = Math.max(0, b / v.boy), hz = Math.max(0, 1 - Math.max(0, g.vx * c + g.vy * s) / 16); g.uyan();
        const F = v.guc * o.guc * pay * Math.max(.2, 1 - uz * uz * .7) * hz * g.m; g.fx += c * F; g.fy += s * F; if (g.mv.tur === 'arkadas') { const a = g.mv.o; a.su = (a.su || 0) + DT * pay; if (a.su > .22) { islak = a; continue; } } else if (g.ti) g.w -= ((p + q) / 2 - n) * F * g.ti * DT * .7; // tepesinden itilen devrilir
      }
      if (islak) D.pat(islak); // su baloncuğu açar, arkadaş serinler (liste gezilirken çıkarılmaz)
    }
  };
})();
