/* Dünya 14 · golet (nilüfer göleti) · bölüm 66–70: dev nilüfer · taş gibi sekme · köprünün altından geri · nilüfer merdiveni · göl şatosu. Düzenekleri duz14.js. Sahibi: bolum14. */
(function () {
  'use strict';
  /* q: x ortası ve ALT kenarı verilir */
  const q = (m, b, x, alt, w, h, ek) => Object.assign({ m, b, x, y: +(alt + (h || w) / 2).toFixed(3), w, h: h || w }, ek), S = { sabit: 1 }, K = (x, y) => ({ tur: 'kurbaga', x, y });
  const G = (no, v) => (MV.bolumler = MV.bolumler || []).push(Object.assign({ no, dunya: 14, biyom: 'golet', ucus: 3, soz: 'b' + no }, v));

  /* 66 · DEV NİLÜFER: yüksek kuş evinin yalnız altı açık */
  G(66, {
    fikir: 'Yüksek taş evin yalnız altı açık: dev nilüfer yaprağına in, seni yukarı o hoplatsın.',
    arkadas: [K(17.8, 8.3), K(19.9, .9)], yildiz: [[7, 4.6], [17.4, 5], [17.6, 10.4]], zayif: [16.6, 1],
    blok: [
      q('tas', 'sutun', 22, 0, 1.6, 12, S), q('tas', 'sutun', 14.3, 5, 1.2, 7, S), q('tas', 'kalas', 18.2, 12, 9.4, .9, S),
      q('tas', 'kutu', 15.3, 6.4, .8, .7, S), q('tas', 'kutu', 20.7, 6.4, 1, .7, S), q('buz', 'kalas', 18, 7.1, 6, .35),
      q('tahta', 'ucgen', 18.2, 12.9, 6.4, 2.6)],
    duzenek: [{ t: 'su', x: 13, w: 16, y: .4 }, { t: 'nilufer', x: 16.6, y: .6, w: 4.2, guc: 20, yon: 83 }], cozum: [{ aci: 12, guc: .75 }, { aci: 0, guc: .9 }]
  });

  /* 67 · TAŞ GİBİ SEK: köprü alçak, evin damı taş */
  G(67, {
    fikir: 'Alçaktan ve hızlı uç: su seni taş gibi sektirsin, alçak köprünün altından geç.',
    ucus: 4, arkadas: [K(11, .9), K(16.2, 6), K(24.6, .9)], yildiz: [[5.4, 3.2], [16.2, 12.4], [18.6, 1.8]], zayif: [9, 1],
    blok: [
      q('tas', 'kalas', 16.4, 4.1, 9.2, .9, S), q('tas', 'kalas', 24.6, 4.7, 6.6, .9, S), q('tas', 'sutun', 27.8, 0, 1.4, 4.7, S),
      q('tahta', 'sutun', 14.6, 5, .6, 2.8), q('tahta', 'sutun', 17.8, 5, .6, 2.8), q('tahta', 'kalas', 16.2, 7.8, 4.6, .5), q('tahta', 'ucgen', 16.2, 8.3, 4, 2),
      q('tahta', 'kutu', 26.4, 0, 1, 1), q('tahta', 'kutu', 23.6, 5.6, 1.3, 1.3), q('tahta', 'kutu', 25.4, 5.6, 1.3, 1.3), q('tahta', 'ucgen', 24.5, 6.9, 3.4, 1.6)],
    duzenek: [{ t: 'su', x: 13, w: 21, y: .4, kopru: [11.8, 21, 4.1] }], cozum: [{ aci: 9, guc: .8 }, { aci: 54, guc: .8 }]
  });

  /* 68 · GERİ HOPLA: terasın kapısı arkada */
  G(68, {
    fikir: 'Taş terasın önü duvar: altından sek, arkadaki geriye yatık yaprak seni terasa geri hoplatsın.', ucus: 4,
    arkadas: [K(16.4, 6.6), K(18.6, .9), K(28.2, 7.1)], yildiz: [[6, 3.6], [20.4, 7.6], [28.2, 9.4]], zayif: [21.6, 1],
    blok: [
      q('tas', 'kalas', 16.2, 4.9, 6.4, .8, S), q('tas', 'sutun', 13.6, 5.7, 1.2, 3.4, S), q('tas', 'kalas', 15.6, 9.1, 5.2, .7, S), q('tahta', 'ucgen', 15.6, 9.8, 3.4, 1.6),
      q('tahta', 'sutun', 26.6, 0, .8, 4.4), q('tahta', 'sutun', 29.8, 0, .8, 4.4), q('tahta', 'kalas', 28.2, 4.4, 4.8, .5), q('tahta', 'sutun', 26.4, 4.9, .7, 1.7), q('tahta', 'sutun', 30, 4.9, .7, 1.7), q('tahta', 'ucgen', 26.4, 6.6, 1.2, 1.1), q('tahta', 'ucgen', 30, 6.6, 1.2, 1.1), q('jole', 'kutu', 28.2, 4.9, 1.7, 1.3), q('tahta', 'kutu', 28.2, 0, 1.5, 1.5)],
    duzenek: [{ t: 'su', x: 14, w: 22, y: .4, kopru: [13, 19.4, 4.9] }, { t: 'nilufer', x: 22.9, y: .6, w: 4.4, guc: 16.2, yon: 109 }], cozum: [{ aci: 18, guc: .8 }, { aci: 63, guc: .95 }]
  });

  /* 69 · NİLÜFER MERDİVENİ */
  G(69, {
    fikir: 'Üç yaprak merdiven gibi: doğru yaprağa in, hoplaya hoplaya en yüksek yuvaya çık.',
    arkadas: [K(28.6, 14), K(20, .9)], yildiz: [[12.6, 6.9], [19.5, 11.6], [13.6, 2.2]], zayif: [9, 1],
    blok: [
      q('tas', 'sutun', 28.6, 0, 1.6, 12.4, S), q('tas', 'kalas', 28.6, 12.4, 4.4, .7, S), q('jole', 'kutu', 30, 13.1, 1.2, 1.4), q('tahta', 'kutu', 30, 14.5, 1.1, 1.1),
      q('tahta', 'sutun', 18.4, 0, .6, 2.6), q('tahta', 'sutun', 21.6, 0, .6, 2.6), q('tahta', 'kalas', 20, 2.6, 4.4, .45), q('tahta', 'ucgen', 20, 3.05, 3.2, 1.7)],
    duzenek: [{ t: 'su', x: 12, w: 17, y: .4 }, { t: 'nilufer', x: 9, y: .6, w: 3, guc: 15, yon: 66 }, { t: 'nilufer', x: 15.9, y: 4.6, w: 3, guc: 15, yon: 66 }, { t: 'nilufer', x: 22.8, y: 8.6, w: 3, guc: 15, yon: 66 }], cozum: [{ aci: 0, guc: .75 }, { aci: 8, guc: .9 }]
  });

  /* 70 · GÖL ŞATOSU */
  G(70, {
    ucus: 4, fikir: 'Göl şatosu: su kapısından sekerek geç, arka yaprak seni balkona atsın; sapanın dibindeki küçük yaprak da en yüksek kuleye. Hangi uçuş kime?',
    arkadas: [K(17, .9), K(16.6, 5.7), K(23.6, 7.1), K(21.4, 12.3)], yildiz: [[13, 12.6], [25.6, 9], [6, 2.4]], zayif: [11.4, 1],
    blok: [
      q('tas', 'kalas', 18.6, 4, 9.2, .8, S), q('tas', 'sutun', 21, 4.8, 1.2, 5.8, S), q('tas', 'kalas', 23.4, 5.6, 3.8, .6, S), q('tas', 'kalas', 22.3, 10.6, 6, .8, S),
      q('tahta', 'sutun', 14.8, 4.8, .6, 2.6), q('tahta', 'sutun', 18.4, 4.8, .6, 2.6), q('tahta', 'kalas', 16.6, 7.4, 4.8, .5), q('tahta', 'kutu', 15.4, 7.9, 1.2, 1.2), q('tahta', 'kutu', 17.8, 7.9, 1.2, 1.2), q('tahta', 'ucgen', 16.6, 9.1, 4.2, 2.2),
      q('tahta', 'kutu', 19.9, 11.4, 1, 1), q('tahta', 'kutu', 23, 11.4, 1.1, 1.1), q('tahta', 'kutu', 24.4, 11.4, 1.1, 1.1), q('tahta', 'ucgen', 23.7, 12.5, 2.4, 1.6), q('tahta', 'ucgen', 19.9, 12.4, 1.1, 1)],
    duzenek: [{ t: 'su', x: 17.8, w: 28.4, y: .4, kopru: [14, 23.2, 4] }, { t: 'nilufer', x: 29.2, y: .6, w: 4.6, guc: 17.6, yon: 107 }, { t: 'nilufer', x: 5.9, y: .6, w: 2.8, guc: 24.4, yon: 52 }], cozum: [{ aci: 0, guc: .9 }, { aci: 45, guc: 1 }, { aci: 27, guc: 1 }]
  });
})();
