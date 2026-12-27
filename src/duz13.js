/* Dünya 13 "ciftlik" düzeneklerinin fiziği. Sahibi: bolum13. Görünüş (gor13.js) yalnız okur. Belirlenimci.
   degirmen {x,y,r:3.6,hiz:60,yon:1,a0:20,guc:15} — göbeği x,y; dört kanat (birer 0,9 geniş). Yalnız Pırıl uçarken döner, inince yumuşakça durur. yon 1: üst kanat İLERİ (sağa) gider; -1: üst kanat geri, ALT kanat ileri gider.
     Pırıl nereden değerse kanadın orada gittiği yöne savrulur (yon 1: üstten ileri, soldan yukarı, alttan geri); savrulurken .4 sn kanatlara takılmaz. Parçaları gerçek itişle savurur.
     o.a açı (derece) · o.don dönüş hızı (derece/sn, sola artı) · ne:'vur' {x,y,vx,vy,piril}
   makara {x,y,ara:6,boyA:3,boyB:3,w:2.8,wb:w,alt} — kirişin ortası x,y; A sepeti solda (x−ara/2), B sağda (x+ara/2); boy: kirişten sepet TABANINA uzaklık. Sepetin kenarı .5, tabanı .4 kalın; tabanın üstü y−boy+.2.
     Başlangıç yükleri denk sayılır; yük değişince (Pırıl biner, taş düşer, yük devrilir) ağırlaşan iner, öteki üstündekiyle çıkar. Arkadaşların ağırlığı sayılmaz. wb: B sepetinin eni (verilmezse w). alt: sepet tabanının inebildiği en düşük yer (.25); altA: yalnız A için. tek: yalnız baştaki yük sayılır (sonradan binen ağırlık etkilemez; yük eksilince öteki iner).
     o.s A'nın indiği yol · o.hiz · o.ya, o.yb sepet tabanlarının y'si · ne:'don' (başladı), 'dur' (yolun sonuna vardı: sepetlerdeki ve çıkan sepetin kaldırdığı yapıdaki arkadaş da kurtulur) */
(function () {
  'use strict';
  const EK = MV.DUZ = MV.DUZ || {}, RAD = Math.PI / 180, { Govde } = MV.Kati, KG = 777, kis = (x, a, b) => x < a ? a : x > b ? b : x;

  EK.degirmen = {
    kur(D, o, d, yer, kutu) {
      d.r = d.r || 3.6; d.hiz = d.hiz || 60; d.yon = d.yon || 1; if (d.a0 === undefined) d.a0 = 20; d.guc = d.guc || 15; d.w = d.h = 2 * d.r; o.a = d.a0; o.don = 0; o.son = -9;
      o.g = D.koy(new Govde({ parca: [kutu(2 * d.r, .9), kutu(.9, 2 * d.r)], x: d.x, y: d.y, a: d.a0 * RAD, sabit: true, sur: .3, zip: .2, mv: { tur: 'duzenek', o } }));
    },
    adim(D, o, u, DT) {
      const v = o.v, h = u ? -v.yon * v.hiz : 0, g = o.g; if (u && u.degirmen && D.t - o.son > .4 && u.degirmen === o) { u.degirmen = null; u.g.grup = 0; }
      if (o.don === h && !h) { if (g.oynar) { g.w = 0; g.oynar = false; } return; }
      const f = h - o.don, e = v.hiz / .3 * DT; o.don = Math.abs(f) <= e ? h : o.don + Math.sign(f) * e; o.a += o.don * DT; g.w = o.don * RAD; g.oynar = o.don !== 0; g.git(v.x, v.y, o.a * RAD);
    },
    carp(D, o, k, dok, govde) {
      const v = o.v, u = D.ucan; if (dok.tur !== 'piril') { if (k.vn > 2.5 && D.t - (o.sonB || -9) > .25 && o.don) { o.sonB = D.t; D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'vur', x: k.x, y: k.y }); } return; }
      if (!u || !o.don || D.t - o.son < .4) return; const dx = govde.x - v.x, dy = govde.y - v.y, l = Math.hypot(dx, dy) || 1, s = v.yon; o.son = D.t; o.vuruldu = D.t;
      govde.vx = s * dy / l * v.guc; govde.vy = -s * dx / l * v.guc; govde.grup = o.g.grup = KG; u.degirmen = o;
      D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'vur', x: k.x, y: k.y, vx: govde.vx, vy: govde.vy, piril: true });
    }
  };

  const KEFE = 2.2; // boş sepetin ağırlığı
  /* g gövdesi s taşıyıcısının üstünde mi (sınır kutularına göre) */
  const ustunde = (g, s) => g.x0 < s.x1 - .06 && g.x1 > s.x0 + .06 && g.y0 < s.ust + .14 && g.y > s.y;
  const L = []; let no = 0;
  function yuk(D, pl, tek) { // sepetin üstündeki her şeyin toplam ağırlığı
    let m = 0; L.length = 0; L.push({ x0: pl.x0, x1: pl.x1, y: pl.taban, ust: pl.taban + .72 }); no++;
    for (let i = 0; i < L.length; i++) {
      for (const b of D.blok) if (b.canli && !b.g.sabit && b.yukNo !== no && b.g.y1 > pl.taban && ustunde(b.g, L[i])) { b.yukNo = no; if (tek === 1) b.ilkYuk = pl; if (tek !== 2 || b.ilkYuk === pl) m += b.g.m; L.push({ x0: b.g.x0, x1: b.g.x1, y: b.g.y, ust: b.g.y1 }); }
      const u = D.ucan; if (u && u.yukNo !== no && ustunde(u.g, L[i])) { u.yukNo = no; pl.pirilde = D.t; if (tek !== 2) m += u.g.m; }
    }
    return m;
  }
  EK.makara = {
    kur(D, o, d, yer, kutu) {
      d.ara = d.ara || 6; d.boyA = d.boyA || 3; d.boyB = d.boyB || 3; d.w = d.w || 2.8; d.wb = d.wb || d.w; if (d.alt === undefined) d.alt = .25; o.s = o.hiz = o.yol = 0; o.say = 0; o.m = [0, 0]; o.m0 = null; o.iniyor = 0;
      const kenar = (x, y, w, h) => ({ v: [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]] });
      o.kg = [-1, 1].map(s => D.koy(new Govde({ parca: (w => [kutu(w, .4), kenar(-w / 2 + .14, .42, .28, .56), kenar(w / 2 - .14, .42, .28, .56)])(s < 0 ? d.w : d.wb), x: d.x + s * d.ara / 2, y: d.y - (s < 0 ? d.boyA : d.boyB), sabit: true, sur: .8, mv: { tur: 'duzenek', o } }))); o.g = o.kg[0];
      o.y0 = [d.y - d.boyA, d.y - d.boyB]; const cik = 1.5; o.enCok = Math.max(0, Math.min(o.y0[0] - (d.altA || d.alt), d.boyB - cik)); o.enAz = -Math.max(0, Math.min(o.y0[1] - d.alt, d.boyA - cik)); this.koy(o);
    },
    koy(o) { const v = o.v; for (let i = 0; i < 2; i++) { const g = o.kg[i], y = o.y0[i] + (i ? o.s : -o.s); g.taban = y; g.vy = i ? o.hiz : -o.hiz; g.oynar = o.hiz !== 0; g.git(v.x + (i ? 1 : -1) * v.ara / 2 + g.kx, y + g.ky); } o.ya = o.kg[0].taban; o.yb = o.kg[1].taban; },
    adim(D, o, u, DT) {
      if (D.oturuyor) return; if (!o.m0) o.m0 = [yuk(D, o.kg[0], 1), yuk(D, o.kg[1], 1)]; if (!u && D.dingin && !o.hiz) return;
      if (o.say++ % 3 === 0) { const q = o.v.tek ? 2 : 0; o.m[0] = yuk(D, o.kg[0], q); o.m[1] = yuk(D, o.kg[1], q); }
      if (u && o.hiz && (D.t - (o.kg[0].pirilde ?? -9) < .1 || D.t - (o.kg[1].pirilde ?? -9) < .1)) u.yavas = 0; // sepet yoldayken uçuş bitmez
      const T = o.m[0] - o.m0[0] - o.m[1] + o.m0[1], top = 2 * KEFE + o.m[0] + o.m[1], once = o.hiz; let h = o.hiz + (Math.abs(T) > .5 ? D.G * T / top * DT : 0); h /= 1 + (Math.abs(T) > .5 ? .5 : 5) * DT; h = kis(h, -8, 8);
      if (Math.abs(T) <= .5 && Math.abs(h) < .08) h = 0;
      if (o.s >= o.enCok && h > 0 || o.s <= o.enAz && h < 0) h = 0;
      if (h) { let s = o.s + h * DT; if (s >= o.enCok || s <= o.enAz) { s = s >= o.enCok ? o.enCok : o.enAz; h = 0; }
        o.yol += s - o.s; o.s = s; if (!o.iniyor && Math.abs(o.yol) > .12) { o.iniyor = 1; D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'don', x: o.v.x, y: o.v.y, yon: Math.sign(o.yol) }); } }
      if (!h && once) { if (Math.abs(o.yol) > .8 && (o.s === o.enCok || o.s === o.enAz)) this.dur(D, o); o.yol = 0; o.iniyor = 0; }
      if (h || once) { o.hiz = h; this.koy(o); }
    },
    dur(D, o) {
      const i = o.yol > 0 ? 0 : 1, g = o.kg[i]; o.vuruldu = D.t; D.olay('duzenek', { duzenek: o.i, t: o.t, ne: 'dur', x: g.x, y: g.taban });
      for (const a of D.ark) if (!a.kurtuldu) for (const q of o.kg) if (a.g.x > q.x0 && a.g.x < q.x1 && a.g.y > q.taban && a.g.y - .9 < q.taban + .8 + (a.kat || 0)) { D.pat(a); break; }
      const c = o.kg[1 - i]; yuk(D, c); for (const a of D.ark) if (!a.kurtuldu) for (let j = 1; j < L.length; j++) if (ustunde(a.g, L[j])) { D.pat(a); break; } // çıkan sepetin kaldırdığı evdeki arkadaş da kurtulur
    },
    carp(D, o, k, dok, govde) { // tepeden inenin hızı sepete geçer (3,6'yı aşmaz: kovadaki arkadaş sarsıntıyla düşmesin, yukarı kadar binsin)
      const i = k.A === o.kg[0] || k.B === o.kg[0] ? 0 : 1; if (D.oturuyor || govde.sabit || k.vn < 2 || dok.tur === 'arkadas' || k.y < o.kg[i].taban || (dok.tur !== 'piril' && dok.tur !== 'blok')) return;
      const top = 2 * KEFE + o.m[0] + o.m[1]; if (i ? o.s <= o.enAz : o.s >= o.enCok) return; o.hiz = kis(o.hiz + (i ? -1 : 1) * k.vn * govde.m / (top + govde.m) * .7, -3.6, 3.6); this.koy(o);
    }
  };
})();
