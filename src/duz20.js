/* Doğum günü düzenekleri: hediye, havai. Belirlenimci; Pırıl değmeden hiçbiri kendiliğinden bir şey oynatmaz. Görünüşü: gor20.js. Sahibi: bolum20.
   hediye {x,y (kutunun ortası), w:2.4, h:w*.8, guc:19, a:90}: kurdeleli kutu, katıdır. Pırıl değince (ya da ağır parça hızla çarpınca) kapağı açılır, yaylı YILDIZ fırlar:
     üstünde ne varsa (kat kat dizilmiş olsa da, ağır taş da) a yönüne savrulur; Pırıl kutunun üstündeyse o da hep aynı yerden aynı hızla. yalniz:1 → yalnız Pırıl açar. Uçuş başına bir kez açılır, sonraki uçuşta yeniden kuruludur.
     o.durum 0 kapalı · 1 açık · o.gec açılalı kaç sn (-1 = hiç) · o.ust kutunun üst yüzü
   havai {x,y, r:4, gecik:.7, a:90, yol:0, guc:15}: çubuklu fişek, katı değildir (Pırıl içinden geçer). Değince fitil yanar; gecik boyunca a yönünde `yol` kadar uçar (0 = yerinde),
     sonra renkli çiçek gibi açılır: r içindeki her şeyi dışa iter, menzilindeki sönük fişeklerin de fitilini yakar. Turda bir kez.
     o.durum 0 bekler · 1 fitil/uçuş · 2 açıldı · o.gec o durumun süresi · o.px,o.py fişeğin şimdiki yeri */
(function () {
  'use strict';
  const EK = MV.DUZ = MV.DUZ || {}, RAD = Math.PI / 180, kis = (x, a, b) => x < a ? a : x > b ? b : x;
  const olay = (D, o, ne, x, y, ek) => D.olay('duzenek', Object.assign({ duzenek: o.i, t: o.t, ne, x, y }, ek));

  EK.hediye = {
    kur(D, o, d, yer, kutu) {
      d.w = d.w || 2.4; d.h = d.h || +(d.w * .8).toFixed(3); d.guc = d.guc || 19; if (d.a === undefined) d.a = 90; o.durum = 0; o.gec = -1; o.son = -1; o.ust = d.y + d.h / 2;
      const a = d.a; d.a = 0; yer(kutu(d.w, d.h), { sur: .7, zip: .05 }); d.a = a; // kutu hep dik durur; a yalnız fırlatma yönü
    },
    carp(D, o, k, d) {
      if (o.durum || o.son === D.atisSay || !D.atisSay || d.tur === 'zemin') return;
      if (d.tur === 'piril' ? k.vn < .8 : o.v.yalniz || d.tur !== 'blok' || k.g < 4 || !D.ucan) return; this.ac(D, o);
    },
    ac(D, o) {
      const v = o.v, u = D.ucan, c = Math.cos(v.a * RAD), s = Math.sin(v.a * RAD), x0 = v.x - v.w / 2, x1 = v.x + v.w / 2; o.durum = 1; o.gec = 0; o.son = D.atisSay; o.vuruldu = D.t; let pir = false;
      const L = D.e.G.filter(g => !g.sabit && !(u && g === u.g) && g.x > x0 - .3 && g.x < x1 + .3 && g.y0 > o.ust - .35).sort((p, q) => p.y0 - q.y0 || p.x - q.x); let y = o.ust;
      for (const g of L) { // üst üste değen katların hepsi: yukarıdaki daha hızlı, kenardaki yana açılarak
        if (g.y0 > y + .45) break; y = Math.max(y, g.y1); const f = 1 + .035 * (g.y - o.ust), p = (g.x - v.x) / (v.w / 2); g.uyan(); g.vx = c * v.guc * f + p * 3.2; g.vy = s * v.guc * f; g.w = -p * 1.6;
      }
      if (u && (u.g.y > o.ust || !L.length)) { // üstü boşsa Pırıl kutunun neresine değse yıldız onu alır
        const g = u.g; pir = true; g.git(v.x, o.ust + D.constructor.R + .05); g.vx = c * v.guc; g.vy = s * v.guc; g.w = 0; g.hava = .1; u.degdi = D.ucusT || 1 / 120; u.yavas = 0; }
      D.hepsiniUyandir(); olay(D, o, 'ac', v.x, o.ust, { piril: pir });
    },
    adim(D, o, u, DT) { if (o.gec >= 0) o.gec += DT; if (o.durum && (o.son !== D.atisSay || !u && o.gec > 2.2)) { o.durum = 0; o.kapT = D.t; } }
  };

  EK.havai = {
    kur(D, o, d) { d.r = d.r || 4; d.gecik = d.gecik || .7; if (d.a === undefined) d.a = 90; d.yol = d.yol || 0; d.guc = d.guc || 15; o.durum = 0; o.gec = 0; o.px = d.x; o.py = d.y; },
    yak(D, o) { if (o.durum) return; o.durum = 1; o.gec = 0; o.vuruldu = D.t; olay(D, o, 'fitil', o.v.x, o.v.y); },
    adim(D, o, u, DT) {
      const v = o.v;
      if (!o.durum) { if (!u) return; const c = Math.cos(v.a * RAD), s = Math.sin(v.a * RAD), X = u.g.x - v.x, Y = u.g.y - v.y, k = kis(X * c + Y * s, -.7, .7); if (Math.hypot(X - c * k, Y - s * k) < D.constructor.R + .42) this.yak(D, o); return; }
      o.gec += DT; if (o.durum === 2) return; D.durgun = D.dinT = 0;
      const q = kis(o.gec / v.gecik, 0, 1), e = kis((q - .25) / .75, 0, 1), m = v.yol * e * e * (1.6 - .6 * e); o.px = v.x + Math.cos(v.a * RAD) * m; o.py = v.y + Math.sin(v.a * RAD) * m; if (q >= 1) this.patla(D, o);
    },
    patla(D, o) {
      const v = o.v, x = o.px, y = o.py; o.durum = 2; o.gec = 0;
      for (const g of D.e.G) {
        if (g.sabit) continue; const X = g.x - x, Y = g.y - y, qx = kis(x, g.x0, g.x1), qy = kis(y, g.y0, g.y1), m = Math.hypot(qx - x, qy - y); if (m > v.r) continue;
        const l = Math.hypot(X, Y) || 1e-6, pir = D.ucan && g === D.ucan.g, f = v.guc * (1 - .6 * m / v.r) * (pir ? .55 : Math.min(1, Math.sqrt(4.5 / g.m))); g.uyan(); g.vx += (l < .05 ? 0 : X / l) * f; g.vy += (l < .05 ? 1 : Y / l) * f + f * .12; if (!g.grup) g.w += kis(X * .25, -1.5, 1.5);
      }
      D.hepsiniUyandir(); olay(D, o, 'ac', x, y, { r: v.r });
      for (const d of D.duz) if (d.t === 'havai' && !d.durum && Math.hypot(d.v.x - x, d.v.y - y) < v.r + .6) this.yak(D, d);
    }
  };
})();
