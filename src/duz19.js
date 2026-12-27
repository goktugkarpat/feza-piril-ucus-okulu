/* Mucit atölyesi (19. dünya) düzeneklerinin fiziği: disli + bant. Belirlenimci. Sahibi: bolum19. Görünüşü: gor19.js.
   disli {x,y (merkez), r:2 (diş ortası yarıçapı), hiz:110 (derece/sn; + sola, saatin tersine), a0 (ilk açı), uyur:1, sure:2.2, kol, kolA:90, id}
     uyur yoksa: Pırıl uçtukça hep `hiz` yönünde döner. uyur:1 → kendi durur; değen Pırıl (ya da sert çarpan parça) onu İTTİĞİ yöne `sure` saniye çevirir (üstünden iten sağa, altından/solundan basan sola).
     Merkez uzaklığı r1+r2 olan komşular birbirine geçer, ters yöne döner. Diş sayısı 4·r (çift): dişler hep aynı irilikte. kol: merkezden uzanan itici kolun boyu.
     o.a açı (derece) · o.hz o anki hız (derece/sn) · o.n diş sayısı · o.calisir. ne:'don'
   bant {x,y (ortası), w:6, h:.8, a, hiz:5 (+ sağa), id, sure:3}
     id yoksa Pırıl uçtukça yürür. id varsa: aynı id'li `dugme`ye basılınca (o turda hep açık kalır) ya da aynı id'li dişli dönünce yürür; dişliyle yürüyen bant dişlinin yönüne gider (saat yönü = sağa).
     o.k -1..1 o anki yürüyüş (1 = hiz) · o.yol yüzeyin gittiği yol (birim). ne:'calis','dur' */
(function () {
  'use strict';
  const EK = MV.DUZ = MV.DUZ || {}, RAD = Math.PI / 180, { Govde } = MV.Kati, kis = (x, a, b) => x < a ? a : x > b ? b : x;
  const olay = (D, o, ne, x, y) => D.olay('duzenek', { duzenek: o.i, t: o.t, ne, x, y }), DIS = .34; // DIS: dişin yarı yüksekliği (gor19.js ile aynı)

  EK.disli = {
    DIS,
    kur(D, o, d, yer, kutu, cokgen) {
      d.r = d.r || 2; if (d.hiz === undefined) d.hiz = 110; d.sure = d.sure || 2.2; d.w = d.h = 2 * (d.r + DIS); const n = o.n = Math.max(6, 2 * Math.round(d.r * 2)); o.hz = 0; o.kal = 0; o.yon = 0; o.calisir = false; o.kom = null; o.a = d.a0 === undefined ? 90 : d.a0;
      for (const e of D.duz) if (e !== o && e.t === 'disli' && Math.abs(Math.hypot(e.v.x - d.x, e.v.y - d.y) - e.v.r - d.r) < .35) { const t = Math.atan2(d.y - e.v.y, d.x - e.v.x) / RAD, f = (t - e.a) * e.n / 360; o.a = t + 180 - (.5 - f) * 360 / n; break; } // diş, komşunun boşluğuna denk gelir
      const R = d.r + DIS, P = [{ r: d.r - DIS }], g = .40; for (let i = 0; i < n / 2; i++) { const q = Math.PI * 2 * i / n, c = Math.cos(q), s = Math.sin(q); P.push(cokgen([[-R, -g * .8], [-R + 2 * DIS, -g], [R - 2 * DIS, -g], [R, -g * .8], [R, g * .8], [R - 2 * DIS, g], [-R + 2 * DIS, g], [-R, g * .8]].map(([x, y]) => [x * c - y * s, x * s + y * c]))); }
      const ek = { sabit: true, sur: .8, zip: .05, mv: { tur: 'duzenek', o } }; o.g = D.koy(new Govde(Object.assign({ parca: P, x: d.x, y: d.y, a: o.a * RAD }, ek))); o.kg = null;
      if (d.kol) { if (d.kolA === undefined) d.kolA = 90; o.kolF = d.kolA - o.a; o.kg = D.koy(new Govde(Object.assign({ parca: [kutu(d.kol, .6)], x: d.x, y: d.y, a: 0 }, ek))); this.kolKoy(o); }
    },
    kolKoy(o) { const v = o.v, q = (o.a + o.kolF) * RAD; o.kg.git(v.x + Math.cos(q) * v.kol / 2, v.y + Math.sin(q) * v.kol / 2, q); },
    komsu(D, o) { return o.kom || (o.kom = D.duz.filter(e => e !== o && e.t === 'disli' && Math.abs(Math.hypot(e.v.x - o.v.x, e.v.y - o.v.y) - e.v.r - o.v.r) < .35)); },
    /* itişi zincir boyunca yayar: komşu ters yöne, küçük olan daha hızlı */
    kur2(D, o, yon, hiz, sure) { const G = [[o, yon, hiz]], gor = [o]; while (G.length) { const [q, y, h] = G.shift(); q.kal = sure; q.yon = y; q.hed = h; if (!q.calisir) { q.calisir = true; q.vuruldu = D.t; olay(D, q, 'don', q.v.x, q.v.y); } for (const e of this.komsu(D, q)) if (!gor.includes(e)) { gor.push(e); G.push([e, -y, h * q.v.r / e.v.r]); } } },
    carp(D, o, k, d) {
      if (!o.v.uyur || !D.ucan) return; const pir = d.tur === 'piril'; if (o.calisir && !(pir && o.kal < o.v.sure - .5)) return; if (!(pir ? k.vn > 1 : d.tur === 'blok' && k.g > 3)) return;
      const rx = k.x - o.v.x, ry = k.y - o.v.y, u = D.ucan, vx = pir ? u.ovx : 0, vy = pir ? u.ovy : -1, m = rx * vy - ry * vx, yon = Math.abs(m) < .6 ? (o.v.hiz < 0 ? -1 : 1) : m > 0 ? 1 : -1;
      this.kur2(D, o, yon, Math.abs(o.v.hiz), o.v.sure);
    },
    adim(D, o, u, DT) {
      const v = o.v; let h = 0; if (v.uyur) { if (o.kal > 0) { o.kal -= DT; h = o.yon * o.hed; D.durgun = D.dinT = 0; } } else if (u) { h = v.hiz; if (!o.calisir) { o.calisir = true; olay(D, o, 'don', v.x, v.y); } }
      if (!h && !o.hz) { o.calisir = false; return; }
      const f = h - o.hz, e = Math.max(60, Math.abs(h || v.hiz)) / .22 * DT; o.hz = Math.abs(f) <= e ? h : o.hz + Math.sign(f) * e; o.a += o.hz * DT;
      const w = o.hz * RAD, g = o.g; g.w = w; g.oynar = o.hz !== 0; g.git(v.x, v.y, o.a * RAD);
      if (o.kg) { this.kolKoy(o); const q = o.kg; q.w = w; q.vx = -w * (q.y - v.y); q.vy = w * (q.x - v.x); q.oynar = g.oynar; }
    }
  };

  EK.bant = {
    kur(D, o, d, yer, kutu, cokgen) {
      d.w = d.w || 6; d.h = d.h || .8; if (d.hiz === undefined) d.hiz = 5; d.sure = d.sure || 3; o.k = 0; o.yol = 0; o.kal = 0; o.basildi = false; o.calisir = false; o.kay = null; const r = d.h / 2, x = d.w / 2 - r, P = [];
      for (let i = 0; i <= 5; i++) { const q = -Math.PI / 2 + Math.PI * i / 5; P.push([x + Math.cos(q) * r, Math.sin(q) * r]); } for (let i = 0; i <= 5; i++) { const q = Math.PI / 2 + Math.PI * i / 5; P.push([-x + Math.cos(q) * r, Math.sin(q) * r]); }
      yer(cokgen(P), { sur: .95, zip: .02 }); const a = (d.a || 0) * RAD; o.c = Math.cos(a); o.s = Math.sin(a);
    },
    adim(D, o, u, DT) {
      const v = o.v; let h = 0;
      if (v.id === undefined) h = u ? 1 : 0;
      else {
        if (!o.kay) o.kay = D.duz.filter(e => (e.t === 'dugme' || e.t === 'disli') && e.v.id === v.id);
        for (const e of o.kay) if (e.t === 'dugme') { if (e.acik) { if (!o.basildi) { o.basildi = true; o.kal = v.sure; } h = u || o.kal > 0 ? 1 : 0; } } else if (e.hz) h = -e.hz / Math.abs(e.v.hiz || 110);
        if (o.kal > 0) { o.kal -= DT; D.durgun = D.dinT = 0; }
      }
      h = kis(h, -1.5, 1.5); if (!h && !o.k) return;
      if (h && !o.calisir) { o.calisir = true; o.vuruldu = D.t; olay(D, o, 'calis', v.x, v.y); }
      const f = h - o.k, e = DT / .35; o.k = Math.abs(f) <= e ? h : o.k + Math.sign(f) * e; if (!h && !o.k) { o.calisir = false; olay(D, o, 'dur', v.x, v.y); }
      const s = o.k * v.hiz, g = o.g; o.yol += s * DT; g.vx = s * o.c; g.vy = s * o.s; g.oynar = o.k !== 0; // yüzey hızı: gövde yerinde durur, üstündekini sürtünme taşır
    }
  };
})();
