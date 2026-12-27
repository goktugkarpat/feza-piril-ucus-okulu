/* Gölet düzenekleri (fizik): nilufer (yaylanan dev yaprak) ve su (gölet yüzeyi: yatık ve hızlı gelen taş gibi seker, dik gelen yumuşakça yüzer). Belirlenimci; görünüşleri gor14.js. Sahibi: bolum14.
   nilufer {x, y, w:2.6, guc:16, a:64}: a fırlatma yönü (90 dik, 90'dan büyük geriye); yaprak o yana hafif yatıktır, y > 1 ise uzun saplı durur. o.n bu uçuşta kaç kez hoplattı · o.bat 0… ne kadar battı (birim) · o.eg yatıklık (radyan)
   su {x, w, y:.4}: x ortası, w eni, y yüzeyin yüksekliği. o.n bu uçuşta kaç kez sekti · o.yuzen Pırıl suda mı. Tahta, buz, jöle, bulut yüzer; taş batar. */
(function () {
  'use strict';
  const DUZ = MV.DUZ = MV.DUZ || {}, RAD = Math.PI / 180, SEK = 3, EGIM = .6, ENAZ = 7.5, YOG = 1.95, kis = (x, a, b) => x < a ? a : x > b ? b : x;
  const mercek = w => { const V = [], h = .36; V.push([-w * .30, -h], [w * .30, -h]); for (let i = 0; i <= 8; i++) { const q = Math.PI * i / 8; V.push([Math.cos(q) * w / 2, -h * .35 + Math.sin(q) * h * .75]); } return V; };

  DUZ.nilufer = {
    kur(D, o, d, yer, kutu, cokgen) {
      d.w = d.w || 2.6; d.guc = d.guc || 16; if (d.yon === undefined) d.yon = d.a === undefined ? 64 : d.a; o.eg = (d.yon - 90) * RAD * .30; o.n = 0; o.bat = 0; o.kim = null; o.son = -9;
      const a = d.a; d.a = o.eg / RAD; yer(cokgen(mercek(d.w)), { sur: .5, zip: 0 }); d.a = a; o.gy = o.g.y; o.kutu = [[d.x - d.w / 2 - .1, d.x + d.w / 2 + .1, Math.max(0, d.y - .5), d.y + .5]]; // kadraj ve inişte kaçınılacak yer
    },
    carp(D, o, k, d, g) {
      if (!D.ucan || !g || g.sabit || d.tur === 'arkadas' || D.t - o.son < .12) return; const v = o.v, c = Math.cos(o.eg), s = Math.sin(o.eg), X = g.x - v.x, Y = g.y - v.y; if (-X * s + Y * c < 0) return; // alttan değen yaylanmaz
      const pir = d.tur === 'piril'; if (!pir && o.n > 5) return;
      const G = v.guc * Math.pow(.92, o.n) * (pir ? 1 : Math.min(1, 1.9 / Math.sqrt(g.m))), a = v.yon * RAD; o.n++; o.son = o.vuruldu = D.t; o.bat = Math.min(.5, o.bat + .16);
      g.vy = Math.sin(a) * G; g.vx = Math.cos(a) * G + (pir ? kis((v.x - g.x) * D.G / (1.3 * g.vy + 1), -2.6, 2.6) : 0); /* çanak yaprak ortaya toplar: neresine inerse insin yay aynı yere varır */ if (pir) { g.w = -g.vx * .5; const u = D.ucan; u.degdi = 0; u.yavas = 0; g.hava = 0; } // hoplayan yeniden uçuyor: yol hep aynı yay
      D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'hopla', x: k.x, y: k.y, piril: pir });
    },
    adim(D, o, u, DT) {
      if (u && u !== o.kim) { o.kim = u; o.n = 0; } // her uçuşta dinlenmiş yaprak
      const h = u ? .16 * Math.min(3, o.n) : 0; if (Math.abs(o.bat - h) < 1e-4) return; o.bat += (h - o.bat) * Math.min(1, DT * 5); const y = o.gy - o.bat; if (Math.abs(o.g.y - y) > 1e-4) o.g.git(o.g.x, y);
    }
  };

  DUZ.su = {
    kur(D, o, d) { d.w = d.w || 12; if (d.y === undefined) d.y = .4; o.n = 0; o.kim = null; o.yuzen = false; o.son = -9; o.x0 = d.x - d.w / 2; o.x1 = d.x + d.w / 2; o.kutu = [[o.x0, o.x1, 0, d.y]]; },
    adim(D, o, u, DT) {
      const Y = o.v.y, R = D.constructor.R; if (u !== o.kim) { o.kim = u; o.n = 0; o.yuzen = false; }
      for (const b of D.blok) { // tahta yüzer, taş batar: batan pay kadar kaldırma + su direnci
        const g = b.g; if (!b.canli || g.sabit || g.uyku || g.y0 >= Y || g.x < o.x0 || g.x > o.x1) continue; const yog = D.constructor.MALZEME[b.v.m].yog, f = Math.min(1, (Y - g.y0) / Math.max(.2, g.y1 - g.y0)), k = 1 / (1 + 5 * f * DT);
        if (g.vy < -3 && !b.islak) { b.islak = 1; D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'yuz', x: g.x, y: Y, blok: b.i }); }
        g.fy += g.m / yog * YOG * f * D.e.g; g.vx *= k; g.vy *= 1 / (1 + 7 * f * DT); g.w *= k;
      }
      if (!u) return; const g = u.g, kat = u.kat || 1, d = Y - (g.y - R * kat); if (d <= 0 || g.x < o.x0 || g.x > o.x1) { if (g.y - R * kat > Y + .5) o.yuzen = false; return; }
      const h = Math.hypot(g.vx, g.vy);
      if (g.vy < -.2 && !o.yuzen && o.n < SEK && h > ENAZ && -g.vy < Math.abs(g.vx) * EGIM) { // taş gibi sekme
        o.n++; o.son = o.vuruldu = D.t; g.vy = Math.min(5.6, Math.max(3.6, -g.vy * .72)); g.vx *= .95; g.w = -g.vx * .6; g.git(g.x, Y + R * kat + .01); D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'sek', x: g.x, y: Y, n: o.n }); return;
      }
      if (!o.yuzen) { if (g.vy > .5) return; o.yuzen = true; o.vuruldu = D.t; if (!u.degdi) u.degdi = D.ucusT || DT; D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'yuz', x: g.x, y: Y, piril: true }); }
      const q = Math.min(1, d / .35); g.fy += g.m * D.e.g * q * 1.02; const k = 1 / (1 + 4.5 * q * DT); g.vx *= k; g.vy *= 1 / (1 + 6 * q * DT); g.w *= k; // yumuşakça durur
    }
  };
})();
