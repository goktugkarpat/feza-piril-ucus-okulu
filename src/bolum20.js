/* Dünya 20 · dogum (doğum günü adası) · bölüm 96–100: dev hediye · iki kulenin arasındaki fişek · hediye bacası · burnu nereye bakıyor? · büyük doğum günü. Sahibi: bolum20. Düzenekleri: duz20.js */
(function () {
  'use strict';
  /* q: bloğun x'i ve ALT kenarı verilir; merkez hesaplanır */
  const q = (m, b, x, alt, w, h, ek) => Object.assign({ m, b, x, y: +(alt + (h || w) / 2).toFixed(3), w, h: h || w }, ek), S = { sabit: 1 }, T = (x, y) => ({ tur: 'tilki', x, y });
  const ekle = v => (MV.bolumler = MV.bolumler || []).push(Object.assign({ dunya: 20, biyom: 'dogum', ucus: 3, soz: 'b' + v.no }, v));

  /* 96 · DEV HEDİYE */
  ekle({ no: 96, ucus: 3, fikir: 'Kocaman hediyenin üstünde ağır taş ev var: kutuya değ, kapağı açılınca ev havaya sıçrasın.', zayif: [16.4, 1.9],
    arkadas: [T(19.4, 4.8), T(19.4, 8.8), T(28, 5), T(28, .9)], yildiz: [[8, 4], [13.5, 11], [28, 9.6]],
    blok: [
      q('tas', 'sutun', 17.4, 3.9, 1, 3.2), q('tas', 'sutun', 21.4, 3.9, 1, 3.2), q('tas', 'kalas', 19.4, 7.1, 5.6, .6),
      q('tas', 'kutu', 17.5, 7.7, .9, 2), q('tas', 'kutu', 21.3, 7.7, .9, 2), q('tas', 'kalas', 19.4, 9.7, 5, .5), q('jole', 'kutu', 18.3, 10.2, 1.2), q('jole', 'kutu', 20.5, 10.2, 1.2), q('jole', 'ucgen', 19.4, 11.4, 3.6, 1.6),
      q('tahta', 'sutun', 26.6, 0, .6, 3.6), q('tahta', 'sutun', 29.4, 0, .6, 3.6), q('tahta', 'kalas', 28, 3.6, 4.2, .5), q('tahta', 'kemer', 28, 4.1, 3.4, 2.6)],
    duzenek: [{ t: 'hediye', x: 19.4, y: 1.95, w: 6, h: 3.9, guc: 13 }], cozum: [{ aci: 2, guc: 1 }, { aci: 47, guc: .91 }, { aci: 47, guc: .8 }] });

  /* 97 · İKİ KULENİN ARASI */
  ekle({ no: 97, ucus: 2, fikir: 'Havai fişek iki taş kulenin arasında bekliyor: yukarıdan in, fitile değ, kuleler çiçek gibi iki yana açılsın.', zayif: [19.5, 9],
    arkadas: [T(16.2, 5.5), T(22.8, 5.5), T(22.8, .9)], yildiz: [[9, 12], [19.5, 8], [26.5, 3]],
    blok: [
      ...[16.2, 22.8].flatMap(x => [q('tas', 'sutun', x - 1.5, 0, .8, 4), q('tas', 'sutun', x + 1.5, 0, .8, 4), q('tas', 'kalas', x, 4, 4.4, .6), q('tas', 'sutun', x - 1.45, 4.6, .8, 2.9), q('tas', 'sutun', x + 1.45, 4.6, .8, 2.9), q('tas', 'kalas', x, 7.5, 4.2, .6), q('tahta', 'ucgen', x, 8.1, 3.4, 2.4)])],
    duzenek: [{ t: 'havai', x: 19.5, y: 5, r: 5.5, guc: 16 }], cozum: [{ aci: 74, guc: 1 }], cozum3: [{ aci: 20, guc: 1 }, { aci: 62, guc: .82 }] });

  /* 98 · HEDİYE BACASI */
  ekle({ no: 98, ucus: 2, fikir: 'Fitil kapalı bacanın tepesinde: önce kapıdaki kulübeyi devir, sonra alttan hediyeye değ, yıldız seni havai fişeğe atsın.', zayif: [18, 1.2],
    arkadas: [T(11.8, .9), T(22.6, 9.5), T(20.4, 13.5)], yildiz: [[6, 7], [18, 7], [26.6, 14]],
    blok: [
      q('tas', 'sutun', 15.6, 5.2, .8, 6.8, S), q('tas', 'sutun', 20.6, 0, .8, 8, S), q('tas', 'sutun', 25, 0, .8, 8, S), q('tas', 'kalas', 22.8, 8, 5.4, .6, S),
      q('tas', 'sutun', 24.6, 8.6, .8, 3.4), q('tas', 'kalas', 20.2, 12, 10.2, .6), q('tahta', 'kemer', 20.4, 12.6, 3.4, 2.4), q('tahta', 'ucgen', 20.4, 15, 3.8, 2),
      q('tas', 'sutun', 10.2, 0, .9, 2.8), q('tas', 'sutun', 13.4, 0, .9, 2.8), q('tas', 'kalas', 11.8, 2.8, 4.6, .6), q('jole', 'ucgen', 11.8, 3.4, 3, 1.6)],
    duzenek: [{ t: 'hediye', x: 18, y: .95, w: 2.6, h: 1.9, guc: 20 }, { t: 'havai', x: 18, y: 9.8, r: 5.5, guc: 17, tut: 'ip', ipBoy: 2.2 }], cozum: [{ aci: 8, guc: 1 }], cozum3: [{ aci: 26, guc: 1 }, { aci: 47, guc: 1 }, { aci: -10, guc: 1 }] });

  /* 99 · BURNU NEREYE BAKIYOR? */
  ekle({ no: 99, ucus: 2, fikir: 'Üç fişeğin burnu ayrı yere bakıyor: hangisi taş evlere uçar? Doğru fitilleri seç.', zayif: [10, 3],
    arkadas: [T(18, .9), T(26, 10.4)], yildiz: [[10.5, 12.5], [18, 9], [30, 7]],
    blok: [
      q('tas', 'sutun', 16.3, 0, 1, 3.4), q('tas', 'sutun', 19.7, 0, 1, 3.4), q('tas', 'kalas', 18, 3.4, 5, .7), q('tas', 'ucgen', 18, 4.1, 3.4, 2),
      q('tas', 'kutu', 26, 0, 5, 4.8, S), q('tas', 'kutu', 26, 4.8, 4.6, 4.7, S), q('tas', 'sutun', 24.3, 9.5, 1, 3.2), q('tas', 'sutun', 27.7, 9.5, 1, 3.2), q('tas', 'kalas', 26, 12.7, 5, .7), q('tas', 'ucgen', 26, 13.4, 3.4, 2)],
    duzenek: [{ t: 'havai', x: 7.2, y: 2.3, r: 4, a: 150, yol: 5, tut: 'balon' }, { t: 'havai', x: 11, y: 6.6, r: 4.6, a: 21, yol: 12.6, guc: 18, gecik: .9, tut: 'balon' }, { t: 'havai', x: 5.2, y: 12.4, r: 4.6, a: -37, yol: 14, guc: 18, gecik: .9, tut: 'balon' }], cozum: [{ aci: 29, guc: 1 }, { aci: 59, guc: .91 }] });

  /* 100 · BÜYÜK DOĞUM GÜNÜ: her yeni dünyadan bir düzenek, dört dünyadan dört arkadaş */
  ekle({ no: 100, ucus: 5, fikir: 'Büyük doğum günü: fener taş kapıyı kaldırır, kütük seni pastanın altındaki dev hediyeye götürür, asma mumdaki fişeğe atar, çark arkadaki bandı yürütür. Hangi uçuş kime?', zayif: [17, 2],
    arkadas: [{ tur: 'inek', x: 21.5, y: 3.75 }, { tur: 'panda', x: 21.5, y: 6.7 }, T(21.5, 9.7), { tur: 'kedi', x: 32, y: 6.4 }], yildiz: [[4.8, 7.6], [28.2, 7.4], [21.5, 17.4]],
    blok: [
      q('tas', 'kutu', 17, 0, 1, 1.7, { sabit: 1, fener: 3 }), q('tas', 'kutu', 17, 1.7, 1, 1.7, { sabit: 1, fener: 3 }),
      q('tas', 'kutu', 19.4, 2.8, 1.4, 2.4), q('tas', 'kutu', 23.6, 2.8, 1.4, 2.4), q('tas', 'kalas', 21.5, 5.2, 6.4, .6),
      q('tas', 'kutu', 19.7, 5.8, 1.3, 2.3), q('tas', 'kutu', 23.3, 5.8, 1.3, 2.3), q('tas', 'kalas', 21.5, 8.1, 5.6, .6),
      q('jole', 'kutu', 19.9, 8.7, .9, 2.1), q('jole', 'kutu', 23.1, 8.7, .9, 2.1), q('bulut', 'kalas', 21.5, 10.8, 4.6, .5), q('bulut', 'top', 20.6, 11.3, 1), q('bulut', 'top', 22.4, 11.3, 1),
      q('tas', 'sutun', 25.5, 0, .8, 8.4, S), q('tas', 'kemer', 32, 5.5, 3.4, 2.6)],
    duzenek: [{ t: 'hediye', x: 21.5, y: 1.4, w: 5.6, h: 2.8, guc: 13, renk: 1, yalniz: 1 }, { t: 'havai', x: 21.5, y: 13.8, r: 4.2, guc: 13, tut: 'balon', renk: 0 }, { t: 'sarmasik', x: 8.6, y: 15, boy: 4.2, guc: 14 }, { t: 'kutuk', x: 7, y: 2, a: 178, x2: 13.6, y2: 1.7, a2: 0 }, { t: 'fener', x: 13.4, y: 6.7, r: 1.5, yuk: 6.6, id: 3 }, { t: 'disli', x: 27.6, y: 2.1, r: 2, uyur: 1, id: 2, hiz: 110, sure: 2.2 }, { t: 'bant', x: 32, y: 5.1, w: 4.6, h: .8, hiz: 3.4, id: 2 }, { t: 'degirmen', x: 30.4, y: 12, r: 3, hiz: 60, yon: -1 }, { t: 'davul', x: 25.9, y: 9.3, w: 2.4, h: 1.5, a: -24, sira: 2 }, { t: 'nilufer', x: 4, y: .6, w: 2.4, guc: 17, yon: 76 }],
    kamera: { sag: 35 }, cozum: [{ aci: 50, guc: 1 }, { aci: 18, guc: 1 }, { aci: 0, guc: 1 }], cozum3: [{ aci: 55, guc: 1 }, { aci: 67, guc: 1 }, { aci: 18, guc: 1 }, { aci: 0, guc: 1 }] });
})();
