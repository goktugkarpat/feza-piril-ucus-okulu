/* Dünya 15 — Müzik Sahnesi (71–75): davul ve trompet. Sahibi: bolum15. Düzenek ölçüleri: duz15.js.
   b(malzeme, biçim, x, ALT kenar, en, boy, ek) · S = kıpırdamaz · k = yavru kedi */
(function () {
  'use strict';
  const L = MV.bolumler = MV.bolumler || [], T = 'tahta', P = 'tas', J = 'jole', Z = 'buz', S = { sabit: 1 };
  const b = (m, bicim, x, alt, w, h, ek) => Object.assign({ m, b: bicim, x, y: +(alt + (h || w) / 2).toFixed(3), w, h: h || w }, ek), k = (x, y) => ({ tur: 'kedi', x, y });
  const B = (no, o) => L.push(Object.assign({ no, dunya: 15, biyom: 'muzik', ucus: 3, duzenek: [], soz: 'b' + no }, o));

  /* 71 — tavandaki dev davul */
  B(71, {
    fikir: 'Kuyunun üstünde asılı dev davul sana bakıyor: derisine sertçe çarp, seni aşağı savursun, buz kapağı kırıp içeri gir.', ucus: 4,
    arkadas: [k(20.2, .9), k(12.6, 4.2)], yildiz: [[7, 8.5], [20.2, 7.6], [12.6, 9.2]],
    blok: [b(P, 'sutun', 17, 0, 1.2, 6.4, S), b(P, 'sutun', 23.4, 0, 1.2, 7, S), b(P, 'kutu', 17.9, 4.5, .6, .6, S), b(P, 'kutu', 22.5, 4.5, .6, .6, S), b(Z, 'kalas', 20.2, 5.1, 5, .45),
      b(T, 'sutun', 11.3, 0, .6, 2.8), b(T, 'sutun', 13.9, 0, .6, 2.8), b(T, 'kalas', 12.6, 2.8, 4, .5), b(T, 'kemer', 12.6, 3.3, 3.4, 2.6), b(J, 'top', 12.6, 5.9, 1.4)],
    duzenek: [{ t: 'davul', x: 22, y: 11.9, w: 6.6, h: 2.6, a: 148, guc: 1.6 }], zayif: [18.6, 10.6], cozum: [{ aci: 35, guc: 1 }, { aci: -5, guc: 1 }], cozum3: [{ aci: 35, guc: 1 }, { aci: -5, guc: 1 }]
  });

  /* 72 — bovling */
  B(72, {
    fikir: 'Trompetin hunisi yukarı bakıyor: içine tepeden düş, seni masanın altından lobutların üstüne top gibi üflesin.',
    arkadas: [k(27.4, .9), k(25, 5.7)], yildiz: [[6, 8.6], [14.6, 9.4], [25, 10.6]],
    blok: [b(P, 'sutun', 11.4, 0, 1, 4.4, S), b(P, 'kalas', 25.2, 4.1, 9.6, .7, S), b(P, 'sutun', 29.4, 0, 1.1, 4.1, S),
      b(T, 'sutun', 21.6, 0, .6, 2.4), b(T, 'sutun', 23.4, 0, .6, 2.4), b(T, 'sutun', 25.2, 0, .6, 2.4),
      b(T, 'sutun', 23.3, 4.8, .6, 2.8), b(T, 'sutun', 26.7, 4.8, .6, 2.8), b(T, 'kalas', 25, 7.6, 4.6, .5), b(T, 'ucgen', 25, 8.1, 3.6, 2)],
    duzenek: [{ t: 'trompet', x: 14.6, y: 5.4, r: 1.8, gir: 90, x2: 18.6, y2: 1.5, a: 0, guc: 23 }], zayif: [14.6, 6], cozum: [{ aci: 55, guc: .7 }, { aci: 40, guc: 1 }]
  });

  /* 73 — davul trompete, trompet yuvaya */
  B(73, {
    fikir: 'Trompetin hunisi aşağı bakıyor: alttaki davula tepeden in, davul seni huniye, trompet de yüksek locaya atsın.',
    arkadas: [k(27, 7.6), k(26.4, 12.8)], yildiz: [[6, 8], [16, 5], [26.4, 17]],
    blok: [b(P, 'sutun', 10.4, 0, 1.1, 6, S), b(P, 'sutun', 29.4, 0, 1, 11, S), b(P, 'kalas', 26.4, 6, 5, .7, S), b(P, 'kalas', 26.2, 11, 7.6, .7, S),
      b(T, 'kutu', 25, 6.7, 1.1, 1.1), b(T, 'kutu', 25, 7.8, 1.1, 1.1),
      b(T, 'sutun', 24.8, 11.7, .6, 2.5), b(T, 'sutun', 28, 11.7, .6, 2.5), b(T, 'kalas', 26.4, 14.2, 4.6, .5), b(T, 'ucgen', 26.4, 14.7, 2.2, 1.6)],
    duzenek: [{ t: 'davul', x: 14.2, y: 1.6, w: 4.4, h: 2, a: -18 }, { t: 'trompet', x: 17.4, y: 8.8, r: 2, gir: -112, x2: 22.3, y2: 9, yer: .8, a: -8, guc: 19 }], zayif: [15.8, 2.2], cozum: [{ aci: 45, guc: 0.8 }, { aci: 40, guc: 1 }], cozum3: [{ aci: 45, guc: 0.8 }, { aci: 55, guc: 1 }, { aci: 45, guc: 1 }]
  });

  /* 74 — üç davullu loca */
  B(74, {
    fikir: 'Üç davul da çalınınca locanın zemini açılır: biri yerde, biri havada ters, biri locanın dibinde. Tek uçuşta kaçını çalabilirsin?', ucus: 4,
    arkadas: [k(27, 6.1), k(27, 10.7)], yildiz: [[5.6, 6.4], [16.6, 3.6], [27, 16]],
    blok: [b(P, 'sutun', 23.8, 0, 1, 9, S), b(P, 'sutun', 30.2, 0, 1, 9, S), b(P, 'kalas', 27, 9, 8.4, .7, S), b(P, 'kutu', 24.6, 4.3, .6, .5, S), b(P, 'kutu', 29.4, 4.3, .6, .5, S),
      b(T, 'sutun', 25.4, 9.7, .6, 2.6), b(T, 'sutun', 28.6, 9.7, .6, 2.6), b(T, 'kalas', 27, 12.3, 4.8, .5), b(Z, 'kutu', 25.4, 12.8, 1, 1), b(Z, 'kutu', 28.6, 12.8, 1, 1), b(T, 'ucgen', 27, 12.8, 1.9, 1.8)],
    duzenek: [{ t: 'davul', x: 12.2, y: .9, w: 3.4, h: 1.7, a: 0, guc: 1.2, id: 1, sira: 0 }, { t: 'davul', x: 16.6, y: 7.2, w: 3.8, h: 1.7, a: 180, id: 1, sira: 2 }, { t: 'davul', x: 20.6, y: .9, w: 3.2, h: 1.7, a: 0, id: 1, sira: 4 }, { t: 'kapi', x: 27, y: 5, w: 5.2, h: .4, dx: 5.4, id: 1 }], zayif: [12.6, 1.8], cozum: [{ aci: 40, guc: 1 }, { aci: -5, guc: 1 }], cozum3: [{ aci: 22.5, guc: 0.95 }, { aci: 52.5, guc: 1 }, { aci: -5, guc: 1 }]
  });

  /* 75 — büyük orkestra şatosu */
  B(75, {
    fikir: 'Orkestra şatosu: tepedeki taş topu huniye düşür, trompet onu şatonun taş ayaklarına yuvarlasın; arkadaki locanın zeminini ise havadaki davul açar.', ucus: 5,
    arkadas: [k(24.2, .9), k(24.2, 6), { tur: 'ayicik', x: 24.2, y: 9.8 }, k(33.2, 6.1)], yildiz: [[6, 9], [15.4, 13], [24.2, 16]],
    blok: [b(P, 'sutun', 12.6, 0, 1.6, 9, S), b(P, 'top', 12.6, 9, 1.8),
      b(P, 'sutun', 22.1, 0, .8, 4.4), b(P, 'sutun', 26.3, 0, .8, 4.4), b(P, 'kalas', 24.2, 4.4, 6.6, .7), b(P, 'sutun', 22.3, 5.1, .8, 3.2), b(P, 'sutun', 26.1, 5.1, .8, 3.2), b(P, 'kalas', 24.2, 8.3, 5.6, .6), b(T, 'kemer', 24.2, 8.9, 3.4, 2.8), b(T, 'ucgen', 24.2, 11.7, 3.8, 2.2), b(J, 'top', 22, 8.9, 1), b(J, 'top', 26.4, 8.9, 1),
      b(P, 'sutun', 31, 0, .8, 7.6, S), b(P, 'sutun', 35.4, 0, .8, 7.6, S), b(P, 'kalas', 33.2, 7.6, 6, .6, S)],
    duzenek: [{ t: 'trompet', x: 15.4, y: 6, r: 1.7, gir: 90, x2: 19, y2: 1.6, a: 0, guc: 27 }, { t: 'davul', x: 20, y: 13.5, w: 4.4, h: 2, a: 42, yalniz: 1, id: 1, sira: 3 }, { t: 'kapi', x: 33.2, y: 5, w: 3.5, h: .4, dx: 4, id: 1 }],
    kamera: { sag: 36.5 }, zayif: [12.6, 9.9], cozum: [{ aci: 50, guc: .85 }, { aci: 40, guc: 1 }], cozum3: [{ aci: 47.5, guc: 1 }, { aci: 57.5, guc: 1 }, { aci: 40, guc: .95 }]
  });
})();
