/* Dünya 19 · atolye (mucit atölyesi) · bölüm 91–95. Sahibi: bolum19. Düzenekleri: duz19.js (disli, bant) */
(function () {
  'use strict';
  /* q: bloğun x'i ve ALT kenarı verilir; merkez hesaplanır */
  const q = (m, b, x, alt, w, h, ek) => Object.assign({ m, b, x, y: +(alt + (h || w) / 2).toFixed(3), w, h: h || w }, ek), S = { sabit: 1 }, K = (x, y) => ({ tur: 'kirpi', x, y });
  const ekle = v => (MV.bolumler = MV.bolumler || []).push(Object.assign({ dunya: 19, biyom: 'atolye', ucus: 3, soz: 'b' + v.no }, v));

  /* 91 · DEV ÇARKLAR */
  ekle({ no: 91, fikir: 'Taş kapı iki dev çarkın tepesinde: birine dokun, çarklar ters döner, kapının ayakları iki yana açılır. Arkadaki gözcüye de aşırtma uç.', zayif: [15, 5],
    arkadas: [K(18.6, 11.05), K(28.4, 6.1), K(24.9, .9)], yildiz: [[8, 7.4], [18.6, 8.2], [23.6, 12.5]],
    blok: [
      q('tas', 'sutun', 15.6, 6.94, 1.3, 2.6), q('tas', 'sutun', 21.6, 6.94, 1.3, 2.6), q('tas', 'kalas', 18.6, 9.54, 8.4, .6),
      q('tas', 'kutu', 16.7, 10.14, .9, 2.3), q('tas', 'kutu', 20.5, 10.14, .9, 2.3), q('tas', 'kalas', 18.6, 12.44, 5.2, .5), q('tahta', 'ucgen', 18.6, 12.94, 3.6, 2),
      q('tas', 'sutun', 10.6, 0, 1.3, 5.8, S), q('tas', 'sutun', 28.4, 0, 1.4, 4.6, S), q('tas', 'kalas', 28.4, 4.6, 4.4, .6, S), q('tahta', 'sutun', 26.9, 5.2, .6, 2.6), q('tahta', 'sutun', 29.9, 5.2, .6, 2.6), q('tahta', 'kalas', 28.4, 7.8, 4.2, .5), q('tahta', 'ucgen', 28.4, 8.3, 3.2, 2)],
    duzenek: [{ t: 'disli', x: 15.6, y: 3.6, r: 3, a0: 90, uyur: 1 }, { t: 'disli', x: 21.6, y: 3.6, r: 3, uyur: 1 }], cozum: [{ aci: 50, guc: 1 }, { aci: 44, guc: 0.7 }], cozum3: [{ aci: 50, guc: 1 }, { aci: 44, guc: 0.7 }] });

  /* 92 · YÜRÜYEN BANT */
  ekle({ no: 92, ucus: 2, fikir: 'Taş ev yürüyen bandın üstünde: direğin tepesindeki düğmeye bas, bant evi ucuna kadar taşısın, ev kenardan insin.', zayif: [15.2, 9.6],
    arkadas: [K(20, 5.3), K(27.6, .9), K(11.4, .9)], yildiz: [[7, 7.6], [20, 11.4], [24, 1.8]],
    blok: [
      q('tas', 'sutun', 18.5, 4.4, .8, 2.6), q('tas', 'sutun', 21.5, 4.4, .8, 2.6), q('tas', 'kalas', 20, 7, 4.4, .6), q('tas', 'ucgen', 20, 7.6, 3, 1.7),
      q('tas', 'sutun', 15.2, 0, 1.2, 9.2, S),
      q('tahta', 'sutun', 9.9, 0, .6, 2.6), q('tahta', 'sutun', 12.9, 0, .6, 2.6), q('tahta', 'kalas', 11.4, 2.6, 4.2, .5), q('tahta', 'ucgen', 11.4, 3.1, 2.6, 1.6)],
    duzenek: [{ t: 'bant', x: 20.6, y: 4, w: 8, h: .8, hiz: 4, id: 1 }, { t: 'dugme', x: 15.2, y: 9.8, a: 90, r: .9, id: 1 }], cozum: [{ aci: 46, guc: 0.83 }, { aci: 2, guc: 0.98 }], cozum3: [{ aci: 50, guc: 0.83 }, { aci: 34, guc: 0.96 }, { aci: -2, guc: 0.73 }] });

  /* 93 · TAŞ SANDIK MAKİNESİ */
  ekle({ no: 93, fikir: 'Çark bandı çevirir: çarkın üstüne uçarsan sandıklar sağa, altına uçarsan sola iner. İki evin de damı sandık bekliyor.', ucus: 3, zayif: [12, 7],
    arkadas: [K(17, .9), K(30.6, .9)], yildiz: [[6, 8.6], [23.6, 12], [8.6, 3.3]],
    blok: [
      q('tas', 'kutu', 20.6, 7.9, 1.4, 1.4), q('tas', 'kutu', 22.6, 7.9, 1.4, 1.4), q('tas', 'kutu', 24.6, 7.9, 1.4, 1.4), q('tas', 'kutu', 26.6, 7.9, 1.4, 1.4),
      q('tas', 'sutun', 15.4, 0, .8, 3, S), q('buz', 'sutun', 18.6, 0, .6, 3), q('buz', 'kalas', 17, 3, 4.2, .5),
      q('tas', 'sutun', 29, 0, .8, 3, S), q('buz', 'sutun', 32.2, 0, .6, 3), q('buz', 'kalas', 30.6, 3, 4.2, .5)],
    duzenek: [{ t: 'bant', x: 23.6, y: 7.5, w: 8.4, h: .8, hiz: 3.4, id: 1 }, { t: 'disli', x: 12, y: 6.8, r: 3, uyur: 1, id: 1, sure: 1.2 }], cozum: [{ aci: 12, guc: 0.81 }, { aci: 63, guc: 0.74 }, { aci: 39, guc: 0.85 }], cozum3: [{ aci: 52, guc: 0.89 }, { aci: 40, guc: 0.89 }, { aci: 20, guc: 0.91 }, { aci: 10, guc: 0.96 }] });

  /* 94 · ÖNCE KAPI */
  ekle({ no: 94, fikir: 'Bandın ucunda kapı var: önce direkteki düğmeyle kapıyı aç, sonra çarkı çevir; taş ev açık kapıdan yürüyüp insin.', ucus: 3, zayif: [12.4, 3],
    arkadas: [K(19.6, 5.3), K(28.6, .9)], yildiz: [[5.4, 5.6], [19.6, 12], [26, 8]],
    blok: [
      q('tas', 'kemer', 19.6, 4.4, 4.4, 3.4), q('tas', 'kutu', 19.6, 7.8, 1.8, 1.5), q('tahta', 'ucgen', 19.6, 9.3, 2.4, 1.6),
      q('tas', 'sutun', 15.6, 0, .9, 10.8, S), q('tas', 'sutun', 25.2, 0, 1, 3.9, S)],
    duzenek: [{ t: 'bant', x: 20.4, y: 4, w: 8.4, h: .8, hiz: 4, id: 1 }, { t: 'disli', x: 12.6, y: 2.45, r: 2, uyur: 1, id: 1 }, { t: 'kapi', x: 25.2, y: 7.4, w: .7, h: 7, id: 2, dx: 0, dy: -7 }, { t: 'dugme', x: 14.8, y: 9.7, a: 180, r: 1.2, id: 2 }], cozum: [{ aci: 46, guc: 0.83 }, { aci: 15, guc: 0.9 }], cozum3: [{ aci: 46, guc: 0.75 }, { aci: 52, guc: 0.86 }, { aci: 37, guc: 0.83 }] });

  /* 95 · MUCİDİN BÜYÜK MAKİNESİ */
  ekle({ no: 95, fikir: 'Büyük makine: çarkın uzun kolu kuleyi yatırır, yolu açar; düğme bandı yürütür, bant taş köşkü indirir. Hangisi önce?', ucus: 3, zayif: [14.4, 5],
    arkadas: [K(18.4, 6.1), K(24, 9.3), K(24, .9), K(30.6, .9)], yildiz: [[7, 9.4], [24, 13.6], [30, 8]],
    blok: [
      q('tas', 'sutun', 17.4, 0, .8, 2.3), q('tas', 'sutun', 19.4, 0, .8, 2.3), q('tas', 'kalas', 18.4, 2.3, 3.4, .5), q('tas', 'kutu', 18.4, 2.8, 2.2, 1.9), q('tahta', 'kalas', 18.4, 4.7, 3.4, .5), q('tas', 'sutun', 17.1, 5.2, .6, 2.6), q('tahta', 'sutun', 19.7, 5.2, .6, 2.6), q('tas', 'kalas', 18.4, 7.8, 3.8, .5), q('tahta', 'ucgen', 18.4, 8.3, 2.8, 1.8),
      q('tas', 'sutun', 22.5, 8.4, .7, 2.5), q('tas', 'sutun', 25.5, 8.4, .7, 2.5), q('tas', 'kalas', 24, 10.9, 4.2, .6), q('tas', 'ucgen', 24, 11.5, 2.8, 1.6),
      q('buz', 'sutun', 22.6, 0, .7, 2.6), q('tas', 'sutun', 25.4, 0, .7, 2.6), q('tas', 'kalas', 24, 2.6, 3.9, .5),
      q('tas', 'kalas', 21, 12.5, 2.4, .5, { sabit: 1, sus: 'bulut' })],
    duzenek: [{ t: 'disli', x: 13.6, y: 5.2, r: 2, uyur: 1, kol: 4.2, kolA: 100, hiz: 70, sure: 1.7 }, { t: 'bant', x: 24.8, y: 8, w: 8, h: .8, hiz: 4, id: 1 }, { t: 'dugme', x: 21, y: 13.5, a: 90, r: .9, id: 1 }],
    cozum: [{ aci: 5, guc: .73 }, { aci: 64, guc: .78 }, { aci: 67, guc: .98 }], cozum3: [{ aci: 52, guc: .7 }, { aci: 34, guc: 1 }, { aci: 67, guc: .98 }] });
})();
