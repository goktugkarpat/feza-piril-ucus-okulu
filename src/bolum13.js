/* Dünya 13 · çiftlik · bölüm 61–65: yel değirmeni ve makara. Sahibi: bolum13. Düzenek ölçüleri: duz13.js.
   q(malzeme, biçim, x, ALT kenar, en, boy, ek) · S = kıpırdamaz · n = yavru inek. cozum = güvenli yol, cozum3 = üç yıldızlı yol. */
(function () {
  'use strict';
  const q = (m, b, x, alt, w, h, ek) => Object.assign({ m, b, x, y: +(alt + (h || w) / 2).toFixed(3), w, h: h || w }, ek), S = { sabit: 1 }, T = 'tahta', P = 'tas', n = (x, y) => ({ tur: 'inek', x, y });
  const C = (no, v) => (MV.bolumler = MV.bolumler || []).push(Object.assign({ no, dunya: 13, biyom: 'ciftlik', ucus: 3, soz: 'b' + no }, v));

  /* 61 · KOCAMAN DEĞİRMEN */
  C(61, {
    fikir: 'Kocaman yel değirmeni yolu kapatır: kanadın üstüne gel, seni arkadaki ahıra o savursun.',
    arkadas: [n(26.4, .9), n(26.4, 5.4)], yildiz: [[7, 9], [15.2, 12.9], [26.4, 11]],
    blok: [q(T, 'sutun', 24.6, 0, .5, 4), q(T, 'sutun', 28.2, 0, .5, 4), q(T, 'kalas', 26.4, 4, 5, .5), q(T, 'sutun', 24.8, 4.5, .5, 2.7), q(T, 'sutun', 28, 4.5, .5, 2.7), q(T, 'kalas', 26.4, 7.2, 4.6, .45), q(T, 'ucgen', 26.4, 7.65, 4, 2.2)],
    duzenek: [{ t: 'degirmen', x: 15.2, y: 6.4, r: 4.6, hiz: 60, yon: 1, a0: 25 }], zayif: [24.6, 3], cozum: [{ aci: 56, guc: 0.775 }, { aci: 72, guc: 0.85 }], cozum3: [{ aci: 56, guc: 0.775 }, { aci: 52, guc: 0.925 }, { aci: 38, guc: 1 }]
  });

  /* 62 · KUYU */
  C(62, {
    ucus: 4,
    fikir: 'İnek kuyunun dibindeki kovada: boş sepete konarsan sen inersin, kova yukarı çıkar. Samanlıktakine ayrıca uç.',
    arkadas: [n(21, 1.35), n(27, 5.1)], yildiz: [[7, 8], [13.8, 8.4], [27, 10.4]],
    blok: [q(P, 'sutun', 19, 0, .9, 5.4, S), q(P, 'sutun', 23, 0, .9, 5.4, S),
      q(T, 'sutun', 25.6, 0, .6, 3.7), q(T, 'sutun', 28.4, 0, .6, 3.7), q(T, 'kalas', 27, 3.7, 4.4, .5), q(T, 'kemer', 27, 4.2, 3.6, 3), q(T, 'ucgen', 27, 7.2, 3.8, 2)],
    duzenek: [{ t: 'makara', x: 17.4, y: 11.4, ara: 7.2, boyA: 5, boyB: 11.15, w: 3.6, wb: 2.9, altA: 2.6 }], zayif: [14.2, 7], cozum: [{ aci: 40, guc: 0.85 }, { aci: 44, guc: 0.775 }], cozum3: [{ aci: 44, guc: 0.925 }, { aci: 42, guc: 0.775 }]
  });

  /* 63 · UÇAN AHIR */
  C(63, {
    fikir: 'Değirmen seni duvarın üstündeki koca topa savursun: top sepete düşünce ahır asansör gibi yükselir.', ucus: 4,
    arkadas: [n(27.4, 1.35), n(32, 6.1)], yildiz: [[6, 8.6], [20, 7.6], [27.4, 9.8]],
    blok: [q(P, 'sutun', 17.2, 0, 1.4, 6, S), q(P, 'top', 17.2, 6, 1.9), q(P, 'kutu', 16.45, 6, .3, .18, S), q(P, 'kutu', 17.95, 6, .3, .18, S),
      q(T, 'sutun', 25.8, .45, .5, 2.6), q(T, 'sutun', 29, .45, .5, 2.6), q(T, 'kalas', 27.4, 3.05, 4.4, .45), q(T, 'ucgen', 27.4, 3.5, 4, 2.2),
      q(P, 'sutun', 32, 0, 1.6, 5.2, S), q(T, 'kemer', 32, 5.2, 3.2, 2.6)],
    duzenek: [{ t: 'degirmen', x: 11.4, y: 5.2, r: 3.2, hiz: 70, yon: 1, a0: 25 }, { t: 'makara', x: 23.8, y: 14.5, ara: 7.2, boyA: 9, boyB: 14.25, w: 4, wb: 4.6 }], zayif: [17.2, 7], cozum: [{ aci: 50, guc: 0.925 }, { aci: 70, guc: 1 }], cozum3: [{ aci: 50, guc: 0.925 }, { aci: 42, guc: 0.775 }]
  });

  /* 64 · TERS DEĞİRMEN */
  C(64, {
    fikir: 'Bu değirmen ters döner: üstüne gelirsen seni yere indirir. Altından geçip sepetin yükünü devir, yukarıdaki inek insin, yükselen sepet de çatıdaki kulübeyi kaldırsın.',
    ucus: 4, arkadas: [n(25.4, 9.7), n(18.6, 9.7)], yildiz: [[12.4, 3.5], [13.6, 14], [28.4, 14.6]],
    blok: [q(P, 'sutun', 21.2, 0, .8, 8.2, S), q(P, 'kalas', 14.4, 7.6, 2, .6, { sabit: 1, sus: 'bulut' }), q(T, 'kalas', 17.95, 8.2, 7.4, .6, { saglam: 1 }), q(P, 'sutun', 23.1, 7.4, .8, 5, S), q(P, 'kalas', 25.5, 12.4, 5.6, .6, S), q(P, 'ucgen', 25.5, 13, 4, 1.6, S), q(P, 'sutun', 27.9, 0, .8, 12.4, S),
      q(T, 'sutun', 17.1, 8.8, .5, 2.6), q(T, 'sutun', 20.1, 8.8, .5, 2.6), q(T, 'ucgen', 18.6, 11.4, 4, 2),
      q(T, 'kalas', 17.3, 2.1, 3.8, .35), q(T, 'kutu', 16.5, 2.45, 1.5, 1.5), q(T, 'kutu', 18.1, 2.45, 1.5, 1.5), q(T, 'top', 16.6, 3.95, 1.5), q(T, 'top', 18.1, 3.95, 1.5)],
    duzenek: [{ t: 'degirmen', x: 9, y: 8.9, r: 2.9, hiz: 60, yon: -1, a0: 25 }, { t: 'makara', x: 21.35, y: 16, ara: 8.1, boyA: 14.6, boyB: 7.4, w: 3.6, altA: 1.4, tek: 1 }], zayif: [16.5, 3], cozum: [{ aci: 14, guc: 1 }], cozum3: [{ aci: 72, guc: 0.925 }, { aci: 58, guc: 1 }, { aci: 68, guc: 0.775 }, { aci: 14, guc: 1 }]
  });

  /* 65 · BÜYÜK ÇİFTLİK ŞENLİĞİ */
  C(65, {
    fikir: 'Büyük çiftlik: değirmenin arkasındaki ahır, siloya inen kova ve damdaki kuzu. Hangi uçuş kime?',
    ucus: 4, arkadas: [n(19, .9), { tur: 'kuzu', x: 19, y: 5.3 }, n(29.4, 1.35)], yildiz: [[12, 11.4], [24, 10.2], [29.4, 11.4]],
    blok: [q(T, 'sutun', 17.2, 0, .6, 3.9), q(T, 'sutun', 20.8, 0, .6, 3.9), q(T, 'kalas', 19, 3.9, 5, .5), q(T, 'sutun', 17.4, 4.4, .5, 2.6), q(T, 'sutun', 20.6, 4.4, .5, 2.6), q(T, 'kalas', 19, 7, 4.6, .45), q(T, 'ucgen', 19, 7.45, 4, 2.2),
      q(P, 'sutun', 27.4, 0, .9, 6.4, S), q(P, 'sutun', 31.4, 0, .9, 6.4, S), q(T, 'kalas', 29.4, 6.4, 5.4, .45), q(T, 'ucgen', 29.4, 6.85, 4.6, 2.4)],
    duzenek: [{ t: 'degirmen', x: 12, y: 6, r: 3.6, hiz: 70, yon: 1, a0: 25 }, { t: 'makara', x: 26.7, y: 15, ara: 5.4, boyA: 7.4, boyB: 14.75, w: 2.9 }], zayif: [17.2, 3], cozum: [{ aci: 45, guc: 0.9 }, { aci: -3, guc: 1 }], cozum3: [{ aci: 48, guc: 0.85 }, { aci: 56, guc: 1 }, { aci: -2, guc: 0.925 }]
  });
})();
