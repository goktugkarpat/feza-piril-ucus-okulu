/* Dünya 18 · bambu ormanı (pandalar) · bölüm 86–90: yaylanan bambu · kâğıt fener · ikisi birlikte · ters yol · iki fenerli saray. Sahibi: bolum18. Düzenekleri: duz18.js, gor18.js */
(function () {
  'use strict';
  /* q: bloğun x'i ve ALT kenarı verilir; merkez hesaplanır */
  const q = (m, b, x, alt, w, h, ek) => Object.assign({ m, b, x, y: +(alt + (h || w) / 2).toFixed(3), w, h: h || w }, ek), S = { sabit: 1 }, A = { sabit: 1, sus: 'aski', susK: .6 }, F = { sabit: 1, fener: 1 }, P = (x, y) => ({ tur: 'panda', x, y });
  const ekle = v => (MV.bolumler = MV.bolumler || []).push(Object.assign({ dunya: 18, biyom: 'bambu', ucus: 3, soz: 'b' + v.no }, v));

  /* 86 · KOCAMAN BAMBU */
  ekle({ no: 86, fikir: 'Kocaman bambu ona çarpanı hep aynı yaya fırlatır: kayanın arkasındaki pandaya bambu götürür, pagodadakine bambunun üstünden uç.', zayif: [10, 5.5],
    arkadas: [P(21.6, .9), P(27.4, 7.6), P(16.9, 8.9)], yildiz: [[5, 5.2], [15, 13], [27.4, 13.6]],
    blok: [
      q('tas', 'kutu', 16.6, 0, 2.2, 3.4, S), q('tas', 'sutun', 16.9, 3.4, 1.5, 4.6, S),
      q('tas', 'kutu', 27.4, 0, 6, 2.8, S),
      q('tahta', 'sutun', 25.4, 2.8, .6, 3.2), q('tahta', 'sutun', 29.4, 2.8, .6, 3.2), q('tahta', 'kutu', 27.4, 2.8, 1.5, 1.5), q('tahta', 'kalas', 27.4, 6, 6.2, .45),
      q('tahta', 'sutun', 25.9, 6.45, .5, 2.6), q('tahta', 'sutun', 28.9, 6.45, .5, 2.6), q('tahta', 'kalas', 27.4, 9.05, 4.8, .4), q('tahta', 'ucgen', 27.4, 9.45, 3.4, 1.7)],
    duzenek: [{ t: 'bambu', x: 10, y: 0, boy: 8, a: 65, guc: 15 }], cozum: [{ aci: 12, guc: .8 }, { aci: 45, guc: .9 }], cozum3: [{ aci: 48, guc: 1 }, { aci: 45, guc: .82 }] });

  /* 87 · TAŞ KAFES */
  ekle({ no: 87, ucus: 2, fikir: 'Kâğıt fener yanınca taş kafesi göğe kaldırır: üstündeki ev kayıp iner, altındaki pandaya yol açılır.', zayif: [18, 11],
    arkadas: [P(18.6, .9), P(22.6, 5.65)], yildiz: [[8, 8.6], [17.6, 13.4], [13.6, 2.4]],
    blok: [
      q('tas', 'kemer', 18.6, 0, 5.4, 4.2, F), q('tas', 'sutun', 26, 0, 1.1, 4.2, S),
      q('tahta', 'kalas', 22.9, 4.2, 7.6, .5, { saglam: 1 }), q('tahta', 'sutun', 21, 4.7, .5, 2.6), q('tahta', 'sutun', 24.2, 4.7, .5, 2.6), q('tahta', 'kalas', 22.6, 7.3, 4.8, .4), q('tahta', 'ucgen', 22.6, 7.7, 3.4, 1.7)],
    duzenek: [{ t: 'fener', x: 17.6, y: 10, yuk: 5, id: 1, r: 1.4 }], cozum: [{ aci: 48, guc: .91 }, { aci: -9, guc: .73 }] });

  /* 88 · BAMBUDAN FENERE */
  ekle({ no: 88, ucus: 3, fikir: 'Fenerin önünü kaya kapatır, ona yalnız bambu atar; fener taş kapıyı kaldırınca bambunun üstünden dümdüz içeri uç.', zayif: [8, 2.4],
    arkadas: [P(20.2, 2.9), P(21, 8.5)], yildiz: [[5, 5.4], [15.6, 12.6], [21, 14.4]],
    blok: [
      q('tas', 'sutun', 7.2, 6.8, 1, 4.6, A), q('tas', 'sutun', 13.6, 0, 1.2, 7, F),
      q('tas', 'kutu', 20.2, 0, 5.2, 2, S), q('tas', 'kalas', 19.2, 7, 9.6, .6, S), q('tas', 'sutun', 23.4, 0, 1.2, 7, S),
      q('tahta', 'sutun', 19.4, 7.6, .5, 2.7), q('tahta', 'sutun', 22.6, 7.6, .5, 2.7), q('tahta', 'kalas', 21, 10.3, 4.8, .4), q('tahta', 'ucgen', 21, 10.7, 3.4, 1.8)],
    duzenek: [{ t: 'bambu', x: 8, y: 0, boy: 3.2, a: 66, guc: 18.9 }, { t: 'fener', x: 13.6, y: 10.8, yuk: 6.4, cik: 4, r: 1.3, id: 1 }], cozum: [{ aci: 0, guc: .8 }, { aci: 15, guc: .91 }], cozum3: [{ aci: 15, guc: .91 }, { aci: 69, guc: 1 }, { aci: 15, guc: .91 }] });

  /* 89 · ASANSÖR */
  ekle({ no: 89, ucus: 5, fikir: 'Panda kuyunun dibindeki asansörde: feneri yakmak için üstünden aş, arkadaki bambu seni geri atsın; asansör pencereye çıkınca dümdüz uç. Kulübedeki panda yolun üstünde.', zayif: [26, 5],
    arkadas: [P(16.2, 1.35), P(23, 6.80)], yildiz: [[8, 11], [22.5, 10.8], [10.5, 5.8]],
    blok: [
      q('tas', 'sutun', 14, 0, 1.1, 3, S), q('tas', 'sutun', 14, 7.8, 1.1, 2.4, A), q('tas', 'sutun', 18.4, 0, 1.1, 6, S), q('tas', 'kalas', 15.3, 10.2, 4.4, .6, S),
      q('tas', 'kalas', 16.2, .1, 2.9, .35, F), q('tas', 'kalas', 16.2, 3.5, 2.9, .4, F),
      q('tahta', 'sutun', 22.0, 0, .5, 5.5), q('tahta', 'sutun', 24.0, 0, .5, 5.5), q('tahta', 'kalas', 23, 5.5, 3, .4)],
    duzenek: [{ t: 'fener', x: 16.2, y: 8.6, yuk: 3.2, r: 1.3, id: 1, cik: .15 }, { t: 'bambu', x: 26, y: 0, boy: 9.5, a: 155, guc: 14.4 }, { t: 'bambu', x: 30.5, y: 0, boy: 11, a: 160, guc: 17 }], cozum: [{ aci: 48, guc: .91 }, { aci: 60, guc: .86 }, { aci: 12, guc: 1 }], cozum3: [{ aci: 24, guc: 1 }, { aci: 48, guc: .91 }, { aci: 12, guc: 1 }] });

  /* 90 · PANDA SARAYI */
  ekle({ no: 90, ucus: 4, fikir: 'Koca saray katını tek fener kaldıramaz: öndekine kendin uç, arkadakine bambudan bambuya atla; kat kalkınca altına dal.', zayif: [8, 2.4],
    arkadas: [P(20, 2.9), P(20, 6.5), P(25.8, 3.5)], yildiz: [[5, 5], [12.6, 12], [25.5, 10.8]],
    blok: [
      q('tas', 'kemer', 20, 0, 7.4, 5.6, F), q('tas', 'kutu', 20, 0, 3.6, 2, S),
      q('tahta', 'sutun', 18.4, 5.6, .5, 2.8), q('tahta', 'sutun', 21.6, 5.6, .5, 2.8), q('tahta', 'kalas', 20, 8.4, 5, .45), q('tahta', 'sutun', 18.8, 8.85, .5, 1.8), q('tahta', 'sutun', 21.2, 8.85, .5, 1.8), q('tahta', 'kalas', 20, 10.65, 4, .4), q('tahta', 'ucgen', 20, 11.05, 2.8, 1.5),
      q('tahta', 'sutun', 24.9, 0, .5, 2.2), q('tahta', 'sutun', 26.7, 0, .5, 2.2), q('tahta', 'kalas', 25.8, 2.2, 3, .4)],
    duzenek: [{ t: 'bambu', x: 8, y: 0, boy: 3.4, a: 66, guc: 22.7 }, { t: 'bambu', x: 29, y: 0, boy: 7.4, a: 130, guc: 13 }, { t: 'fener', x: 16.8, y: 10, yuk: 7, cik: 4.5, sure: 2.4, id: 1 }, { t: 'fener', x: 23.2, y: 10, yuk: 7, cik: 4.5, sure: 2.4, id: 1 }], cozum: [{ aci: 0, guc: .8 }, { aci: 30, guc: .93 }, { aci: 15, guc: 1 }], cozum3: [{ aci: 0, guc: .8 }, { aci: 60, guc: .79 }, { aci: 15, guc: 1 }] });
})();
