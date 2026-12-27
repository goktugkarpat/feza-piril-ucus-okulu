/* Dünya 15 "muzik" düzeneklerinin fiziği: davul, trompet. Belirlenimci; Pırıl uçmazken kendiliğinden bir şey oynatmaz. Görünüşü gor15.js. Sahibi: bolum15.
   davul {x,y,a:0,w:3,h:w*.5,id,sira:0,guc:1,yan:.3} — x,y gövdenin ORTASI; a derinin baktığı yöne eğim (0 = deri yukarıda, 90 = sola, -90 = sağa, 180 = aşağıda). Deriye değen Pırıl derinin baktığı yöne sekip gider: sert vuruş daha uzağa.
     Aynı id'li bütün davullar (sırasız) çalınınca o id'li kapılar açılır; çalınan davul tur sonuna dek çalınmış kalır. sira 0..4 yalnız nota/renk. yalniz:1 → düşen parça ses çıkarır ama çalınmış saymaz, yalnız Pırıl çalar.
     o.calindi 0|1 · o.tamam 0|1 (takım bitti) · o.vuruldu son vuruş (D.t) · o.vx,o.vy vuruşun yeri. ne:'cal' ({guc 0..1, sira, ilk}), 'tamam'
   trompet {x,y,gir:180,a,x2,y2,guc:18,r:1.6} — x,y HUNİNİN ağzının ortası, gir huninin baktığı yön (180 sola, 90 yukarı, -90 aşağı) · x2,y2 üfleyen ağzın ortası (verilmezse x+3.6,y), a üfleme yönü. yer:.6 yalnız görünüş: yüzlü gövdenin iki ağız arasındaki yeri (0..1).
     Pırıl'ı ve 2.1'den küçük topları yutar, .4 sn sonra hep aynı yerden aynı hızla üfler. o.durum 0|1 (içinde biri var) · o.ic 0..1 yoldaki yeri · o.pir içindeki Pırıl mı · o.vuruldu son üfleme (D.t). ne:'yut','ufle' */
(function () {
  'use strict';
  const EK = MV.DUZ = MV.DUZ || {}, RAD = Math.PI / 180, kis = (x, a, b) => x < a ? a : x > b ? b : x, R = .95, SURE = .4, { Govde } = MV.Kati;

  EK.davul = {
    kur(D, o, d, yer, kutu) {
      d.w = d.w || 3; d.h = d.h || +(d.w * .5).toFixed(3); d.a = d.a || 0; d.sira = d.sira || 0; o.calindi = o.tamam = 0; o.an = -9; o.kim = null; o.say = 0; o.vx = d.x; o.vy = d.y; o.nisan = o; /* nisan: sanal çocuk buraya nişan alabilir (parlayan, henüz kullanılmamış düzenek) */
      yer(kutu(d.w, d.h), { zip: .35, sur: .5 }); const c = Math.abs(Math.cos(d.a * RAD)), s = Math.abs(Math.sin(d.a * RAD)), X = (d.w * c + d.h * s) / 2, Y = (d.w * s + d.h * c) / 2; o.kutu = [[d.x - X, d.x + X, Math.max(0, d.y - Y), d.y + Y]];
    },
    carp(D, o, k, d, g) {
      if (!D.atisSay || d.tur === 'zemin' || d.tur === 'arkadas') return; const v = o.v, pir = d.tur === 'piril', u = D.ucan; if (pir ? k.vn < .8 : k.g < 1.1) return;
      const nx = -Math.sin(v.a * RAD), ny = Math.cos(v.a * RAD), X = g.x - v.x, Y = g.y - v.y, ust = X * nx + Y * ny > v.h / 2 - .05;
      if (pir && u && u.g === g && ust) { // deri: yana gidişin `yan` kadarı kalır, dikine hep gergin deri iter
        if (o.kim !== u) { o.kim = u; o.say = 0; }
        if (o.say < 3) { o.say++; const tx = ny, ty = -nx, t = (u.ovx * tx + u.ovy * ty) * (v.yan === undefined ? .3 : v.yan), q = kis(8.5 + k.vn * .5, 10, 18) * (v.guc || 1) * (o.say > 1 ? .7 : 1); g.vx = nx * q + tx * t; g.vy = ny * q + ty * t; g.w *= .3; g.hava = .12; u.degdi = D.ucusT; u.yavas = 0; }
      }
      if (D.t - o.an < .14) return; o.an = o.vuruldu = D.t; o.vx = k.x; o.vy = k.y; const ilk = !o.calindi && (pir || !v.yalniz); if (ilk) { o.calindi = 1; o.nisan = null; } D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'cal', x: k.x, y: k.y, sira: v.sira, guc: kis(k.g / 14, .2, 1), ilk });
      if (!ilk || v.id === undefined) return; const T = D.duz.filter(q => q.t === 'davul' && q.v.id === v.id); if (!T.every(q => q.calindi)) return;
      for (const q of T) q.tamam = 1; for (const q of D.duz) if (q.t === 'kapi' && q.v.id === v.id) q.aciliyor = true; D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'tamam', x: v.x, y: v.y, id: v.id });
    }
  };

  EK.trompet = {
    kur(D, o, d) {
      d.r = d.r || 1.6; d.guc = d.guc || 18; d.a = d.a || 0; if (d.gir === undefined) d.gir = 180; if (d.x2 === undefined) { d.x2 = d.x + 3.6; d.y2 = d.y; }
      o.durum = o.ic = o.sure = o.bekle = o.say = 0; o.tut = o.kim = null; o.pir = false; o.nisan = { g: { x: d.x, y: d.y, c: 1, s: 0, a: 0 } }; const mx = o.mx = Math.cos(d.gir * RAD), my = o.my = Math.sin(d.gir * RAD), cx = o.cx = Math.cos(d.a * RAD), cy = o.cy = Math.sin(d.a * RAD), P = [];
      const koni = (x, y, c, s, r) => P.push({ v: [[-1.5, -.4], [-.2, -r * .82], [-.2, r * .82], [-1.5, .4]].map(([a, b]) => [x + a * c - b * s - d.x, y + a * s + b * c - d.y]) }); koni(d.x, d.y, mx, my, d.r); koni(d.x2, d.y2, cx, cy, d.r * .8);
      const ax = d.x - mx * 1.3, ay = d.y - my * 1.3, bx = d.x2 - cx * 1.3, by = d.y2 - cy * 1.3, L = Math.hypot(bx - ax, by - ay); if (L > .3) { const ex = (bx - ax) / L, ey = (by - ay) / L, n = .4; P.push({ v: [[ax + ey * n, ay - ex * n], [bx + ey * n, by - ex * n], [bx - ey * n, by + ex * n], [ax - ey * n, ay + ex * n]].map(q => [q[0] - d.x, q[1] - d.y]) }); }
      const g = new Govde({ parca: P, sabit: true, sur: .3, zip: .2, mv: { tur: 'duzenek', o } }); g.git(d.x + g.kx, d.y + g.ky); g.grup = o.grup = ++D.grupNo; o.g = D.koy(g); o.kutu = [[g.x0 - .2, g.x1 + .2, Math.max(0, g.y0), g.y1 + .3]];
    },
    adim(D, o, u, DT) {
      const v = o.v; if (o.bekle > 0) o.bekle -= DT; if (u && o.kim !== u) { o.kim = u; o.say = 0; }
      const g = o.tut; if (g) {
        if (g.cikti) { o.tut = null; o.durum = o.ic = 0; return; } o.sure += DT; o.ic = Math.min(1, o.sure / SURE); D.durgun = D.dinT = 0; if (o.pir && u) { u.yavas = 0; u.degdi = D.ucusT; } g.uyan();
        if (o.sure < SURE) { const k = Math.min(1, o.sure / .14), m = kis((o.sure - .14) / (SURE - .14), 0, 1), x = v.x - o.mx * .5, y = v.y - o.my * .5; g.git(o.gx + (x - o.gx) * k + (v.x2 - x) * m, o.gy + (y - o.gy) * k + (v.y2 - y) * m); g.vx = g.vy = g.w = 0; g.fx = 0; g.fy = g.m * D.e.g; return; }
        o.tut = null; o.durum = 0; o.ic = 0; o.bekle = .5; o.vuruldu = D.t; o.nisan = null; g.git(v.x2 + o.cx * .5, v.y2 + o.cy * .5); g.vx = o.cx * v.guc; g.vy = o.cy * v.guc; g.w = 0; g.fx = g.fy = 0; o.birak = g; if (o.pir) g.hava = .1; D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'ufle', x: v.x2, y: v.y2, pir: o.pir }); return;
      }
      if (o.birak && (o.birak.cikti || Math.hypot(o.birak.x - v.x2, o.birak.y - v.y2) > 2.4)) { o.birak.grup = 0; o.birak = null; }
      if (o.bekle > 0 || o.birak || !D.atisSay) return;
      const bak = (g, pir) => { const X = g.x - v.x, Y = g.y - v.y, s = X * o.mx + Y * o.my, t = Math.abs(-X * o.my + Y * o.mx); if (s < -.5 || s > .9 || t > v.r || g.vx * o.mx + g.vy * o.my > 1) return; if (pir && ++o.say > 2) { o.bekle = 9; return; }
        o.tut = g; o.pir = pir; o.durum = 1; o.sure = o.ic = 0; o.gx = g.x; o.gy = g.y; g.grup = o.grup; g.uyan(); D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'yut', x: v.x, y: v.y, pir }); };
      if (u) { bak(u.g, true); if (o.tut) return; } for (const b of D.blok) if (b.canli && b.v.b === 'top' && b.v.m !== 'balon' && b.v.w <= 2.1 && !b.g.sabit && !b.g.uyku && !D.asili(b)) { bak(b.g, false); if (o.tut) return; }
    }
  };
})();
