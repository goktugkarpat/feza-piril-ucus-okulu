/* Bambu ormanı düzeneklerinin fiziği: bambu (tutup hep aynı yaya fırlatır) ve fener (yanınca bağlı taşı yukarı taşır). Belirlenimci. Görünüşü gor18.js. Sahibi: bolum18.
   bambu {x,y:0,boy:6,a:60 (fırlatma yönü; 90'dan büyükse geriye),guc:19}: o.durum 0 bekler / 1 eğiliyor / 2 savuruyor · o.e gövdenin tepe eğikliği (radyan, + sağa) · uçuş başına bir kez tutar. MV.bambuUc(boy,e,s,c) gövdenin s (0..1) noktasını verir.
   fener {x,y,yuk:5,id,sure}: `fener:id` yazılı bloklar yükselir; aynı id'li fenerlerin HEPSİ yanınca kalkar. o.acik 0/1 yandı mı · o.kalk 0..1 · o.dy şu anki yükselme · o.L yükler. Yakmadan önce yükler taş gibi yerinde durur (sabit yaz). */
(function () {
  'use strict';
  const DUZ = MV.DUZ = MV.DUZ || {}, RAD = Math.PI / 180, EGIL = .35, SAVUR = .11, EN = 1.12, kis = (x, a, b) => x < a ? a : x > b ? b : x;
  const olay = (D, o, ne, x, y) => D.olay('duzenek', { duzenek: o.i, t: o.t, ne, x, y });
  const tut = (D, g, x, y) => { g.git(x, y); g.vx = g.vy = 0; g.fx = 0; g.fy = g.m * D.e.g; };
  /* eğilen gövde: her yeri aynı kavisli yay */
  const uc = MV.bambuUc = (boy, e, s, c) => { const q = e * s; if (Math.abs(e) < 1e-3) { c.x = boy * s * q * .5; c.y = boy * s; } else { c.x = boy * (1 - Math.cos(q)) / e; c.y = boy * Math.sin(q) / e; } return c; }, P = { x: 0, y: 0 };

  DUZ.bambu = {
    kur(D, o, d) { d.y = d.y || 0; d.boy = d.boy || 6; if (d.a === undefined) d.a = 60; d.guc = d.guc || 19; if (!d.w) d.w = 1.6; o.durum = 0; o.e = 0; o.kim = null; o.sure = 0; o.yon = Math.cos(d.a * RAD) >= 0 ? 1 : -1; o.hedef = { x: d.x, y: d.y + d.boy * .7, a: 0, c: 1, s: 0 }; },
    adim(D, o, u, DT) {
      if (!u) { if (o.durum) { o.durum = 0; o.e = 0; } return; } const v = o.v, g = u.g;
      if (!o.durum) {
        if (o.kim === u || u.tutan) return; const y = kis(g.y, v.y + .5, v.y + v.boy), dx = g.x - v.x, dy = g.y - y, r = D.constructor.R * .8; if (dx * dx + dy * dy > r * r) return;
        o.kim = u; u.tutan = o; o.durum = 1; o.sure = 0; o.gx = g.x; o.gy = g.y; o.vuruldu = D.t; g.w = 0; olay(D, o, 'egil', g.x, g.y); return;
      }
      o.sure += DT; u.degdi = 0; u.yavas = 0; D.durgun = D.dinT = 0;
      if (o.durum === 1) {
        const q = kis(o.sure / EGIL, 0, 1), k = Math.sin(q * Math.PI / 2); o.e = -o.yon * EN * k; uc(v.boy, o.e, .94, P); const t = kis(o.sure / .2, 0, 1), m = t * t * (3 - 2 * t);
        tut(D, g, o.gx + (v.x + P.x - o.gx) * m, o.gy + (v.y + P.y - o.gy) * m); if (q >= 1) { o.durum = 2; o.sure = 0; } return;
      }
      const q = kis(o.sure / SAVUR, 0, 1); o.e = -o.yon * EN * (1 - q * q); uc(v.boy, o.e, .94, P); tut(D, g, v.x + P.x, v.y + P.y); if (q < 1) return;
      o.durum = 0; o.e = 0; u.tutan = null; g.hava = 0; g.vx = Math.cos(v.a * RAD) * v.guc; g.vy = Math.sin(v.a * RAD) * v.guc; u.ovx = g.vx; u.ovy = g.vy; olay(D, o, 'firlat', g.x, g.y);
    }
  };

  DUZ.fener = {
    kur(D, o, d) { d.r = d.r || 1.15; d.yuk = d.yuk || 5; d.sure = d.sure || Math.max(1.2, d.yuk * .4); o.acik = 0; o.kalk = 0; o.dy = 0; o.sure = -1; o.hedef = { x: d.x, y: d.y, a: 0, c: 1, s: 0 }; o.L = D.blok.filter(b => b.v.fener !== undefined && b.v.fener === d.id); o.bas = null; },
    adim(D, o, u, DT) {
      const v = o.v;
      if (!o.acik) {
        if (!u) return; const dx = u.g.x - v.x, dy = u.g.y - v.y, r = v.r + D.constructor.R * .85; if (dx * dx + dy * dy > r * r) return;
        o.acik = 1; o.vuruldu = D.t; olay(D, o, 'yan', v.x, v.y); const F = D.duz.filter(q => q.t === 'fener' && q.v.id === v.id); if (F.every(q => q.acik)) for (const q of F) q.sure = -.3; else return;
        o.usta = 1; // yükü son yanan taşır, ötekiler birlikte yükselir
      }
      if (!o.acik || o.kalk >= 1 || o.sure === -1) return; const once = o.sure; o.sure += DT; D.durgun = D.dinT = 0; if (o.sure < 0) return;
      if (o.usta && once < 0) { D.hepsiniUyandir(); o.bas = o.L.map(b => { const g = b.g; g.sabit = g.oynar = true; g.uyku = false; g.tm = g.ti = 0; g.vx = g.vy = g.w = 0; return [g.x, g.y, g.a]; }); olay(D, o, 'kalk', v.x, v.y); }
      o.kalk = Math.min(1, o.sure / v.sure); const k = o.kalk * o.kalk * (3 - 2 * o.kalk); o.dy = v.yuk * k; if (!o.usta) return;
      for (let i = 0; i < o.L.length; i++) { const g = o.L[i].g, b = o.bas[i], x = b[0], y = b[1] + o.dy; if (o.kalk >= 1) { g.git(x, y, b[2]); g.vx = g.vy = g.w = 0; g.oynar = false; } else { g.vx = 0; g.vy = (y - g.y) / DT; g.git(x, y, b[2]); } }
    }
  };
})();
