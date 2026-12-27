/* Dünya 16 · safari (bal sarısı savan) · bölüm 76–80: asmayla aşırtma · dar pencereden su · ters bakan fil · önce kapı sonra su · Aslan Kayası. Sahibi: bolum16. Düzenekleri: duz16.js */
(function () {
  'use strict';
  /* q: bloğun x'i ve ALT kenarı verilir; merkez hesaplanır */
  const q = (m, b, x, alt, w, h, ek) => Object.assign({ m, b, x, y: +(alt + (h || w) / 2).toFixed(3), w, h: h || w }, ek), S = { sabit: 1 }, A = (x, y, tur) => ({ tur: tur || 'aslan', x, y });
  const ekle = (no, v) => (MV.bolumler = MV.bolumler || []).push(Object.assign({ no, dunya: 16, biyom: 'safari', ucus: 3, soz: 'b' + no }, v));

  /* 76 · ASMA: akasyadan sarkan asma, kaya duvarın üstünden dikine atar */
  ekle(76, {
    ucus: 2, fikir: 'Kaya duvar çok yüksek: akasyadan sarkan asmaya tutun, seni duvarın ardındaki uzun kuleye o savursun; duvarın önündeki kulübeye ayrıca alçaktan uç.', zayif: [11.5, 7.6],
    arkadas: [A(21.5, 11.45), A(12.6, .9)], yildiz: [[5.4, 6.2], [17.6, 11.6], [24.5, 15.6]],
    blok: [
      q('tas', 'kutu', 16.4, 0, 1.6, 8, S),
      q('tas', 'kutu', 9.2, 0, 1.4, 1.3, S), q('tahta', 'sutun', 11.2, 0, .6, 2.6), q('tahta', 'sutun', 14, 0, .6, 2.6), q('tahta', 'kalas', 12.6, 2.6, 4, .5),
      q('tahta', 'sutun', 19.6, 0, .7, 4.6), q('tahta', 'sutun', 23.4, 0, .7, 4.6), q('tahta', 'kalas', 21.5, 4.6, 5.4, .5),
      q('tahta', 'sutun', 19.8, 5.1, .7, 5), q('tahta', 'sutun', 23.2, 5.1, .7, 5), q('tahta', 'kalas', 21.5, 10.1, 5, .45),
      q('tahta', 'sutun', 19.9, 10.55, .5, 2.2), q('tahta', 'sutun', 23.1, 10.55, .5, 2.2), q('tahta', 'kalas', 21.5, 12.75, 4.6, .4), q('tahta', 'ucgen', 21.5, 13.15, 3.6, 1.8)],
    duzenek: [{ t: 'sarmasik', x: 10.6, y: 13, boy: 6 }], cozum: [{ aci: 30, guc: .9 }, { aci: 5, guc: 1 }], cozum3: [{ aci: 30, guc: .9 }, { aci: 60, guc: 1 }, { aci: 5, guc: 1 }] });

  /* 77 · DAR PENCERE */
  ekle(77, {
    fikir: 'Kaya duvarın penceresi Pırıl’a dar ama suya değil: file dokun, arkadaki yuvayı pencereden geçen su yıksın. Üst kattaki inatçıysa duvarın üstünden aş.', zayif: [9, 4.2],
    arkadas: [A(22.4, 2.1), A(22.4, 5.4)], yildiz: [[4.6, 5.6], [16.4, 9.6], [28.8, 11]],
    blok: [
      q('tas', 'kutu', 16.4, 0, 1.4, 1.6, S), q('tas', 'kutu', 16.4, 3.2, 1.4, 3.4, S),
      q('tahta', 'kutu', 22.4, 0, 1.6, 1.2), q('tahta', 'sutun', 20.6, 0, .7, 4), q('tahta', 'sutun', 24.2, 0, .7, 4), q('tahta', 'kalas', 22.4, 4, 5, .5),
      q('tahta', 'sutun', 20.8, 4.5, .6, 2.6), q('tahta', 'sutun', 24, 4.5, .6, 2.6), q('tahta', 'kalas', 22.4, 7.1, 4.6, .45), q('tahta', 'ucgen', 22.4, 7.55, 3.6, 1.8)],
    duzenek: [{ t: 'hortum', x: 9.6, a: 0 }], cozum: [{ aci: 0, guc: .6 }, { aci: 50, guc: .8 }], cozum3: [{ aci: 40, guc: 1 }, { aci: 60, guc: .8 }] });

  /* 78 · TERS BAKAN FİL: kulenin arkasındaki file asma ulaştırır, su geri yıkar */
  ekle(78, {
    fikir: 'Fil bu kez kulenin arkasında ve bize bakıyor: asma seni kulenin üstünden aşırıp filin sırtına indirsin, su arka kapıdan içeri girsin.', zayif: [9.4, 7.6],
    arkadas: [A(18.8, 2.1), A(19.6, 7)], yildiz: [[4.6, 5.8], [17.4, 13.4], [13.2, 5.4]],
    blok: [
      q('tas', 'kutu', 15.6, 0, 2, 5.4, S), q('tas', 'kalas', 19, 5.4, 8.8, .7, S),
      q('tahta', 'kutu', 18.8, 0, 1.6, 1.2), q('tahta', 'sutun', 21.6, 0, .7, 3), q('tahta', 'kutu', 21.6, 3, 1.4, 1.3),
      q('tahta', 'sutun', 18, 6.1, .6, 2.7), q('tahta', 'sutun', 21.2, 6.1, .6, 2.7), q('tahta', 'kalas', 19.6, 8.8, 4.6, .45), q('tahta', 'ucgen', 19.6, 9.25, 3.4, 1.8)],
    duzenek: [{ t: 'sarmasik', x: 9.4, y: 13.6, boy: 5.2 }, { t: 'hortum', x: 29, a: 0, yon: -1 }], cozum: [{ aci: 40, guc: .9 }, { aci: 27, guc: 1 }], cozum3: [{ aci: 40, guc: .9 }, { aci: 21, guc: .9 }, { aci: 27, guc: 1 }] });

  /* 79 · ÖNCE HANGİSİ: su kapalı kapıya çarpar; kapının zili asmanın yolunda */
  ekle(79, {
    ucus: 4, fikir: 'Kapalı kapı suyu durdurur: önce asmayla yukarıdaki zile uç, kapı açılınca file dokun; su bütün geçidi yıkasın.', zayif: [10, 7.6],
    arkadas: [A(19.4, 2.1), A(22.4, 2.1), A(20.8, 6.3)], yildiz: [[4.4, 4.6], [17.2, 12.2], [20.8, 11.4]],
    blok: [
      q('tas', 'kalas', 20, 4.6, 11, .8, S), q('tas', 'sutun', 25.1, 0, .8, 4.6, S), q('tahta', 'kutu', 19.4, 0, 1.6, 1.2), q('tahta', 'kutu', 22.4, 0, 1.6, 1.2), q('tahta', 'sutun', 17.4, 0, .6, 3), q('tahta', 'sutun', 20.9, 0, .6, 3),
      q('tahta', 'sutun', 19.2, 5.4, .6, 2.8), q('tahta', 'sutun', 22.4, 5.4, .6, 2.8), q('tahta', 'kalas', 20.8, 8.2, 4.4, .45), q('tahta', 'ucgen', 20.8, 8.65, 3.2, 1.6),
      q('tas', 'sutun', 25.9, 5.4, .8, 9.6, S)],
    duzenek: [{ t: 'sarmasik', x: 9.8, y: 13.6, boy: 5.8 }, { t: 'hortum', x: 9.6, a: 0 }, { t: 'kapi', x: 15.2, y: 2.3, w: .8, h: 4.6, id: 1 }, { t: 'dugme', x: 25.2, y: 13.2, a: 180, r: 1.1, id: 1 }], cozum: [{ aci: 35, guc: .9 }, { aci: 0, guc: .6 }, { aci: 67, guc: .9 }], cozum3: [{ aci: 35, guc: .9 }, { aci: 0, guc: .6 }, { aci: 65, guc: 1 }] });

  /* 80 · ASLAN KAYASI */
  ekle(80, {
    ucus: 4, fikir: 'Aslan Kayası: bir asma seni öbür asmaya, o da kayanın tepesine atar; fil alttaki geçidi yıkar, kayanın dibindeki yuvaya yüksekten uç.', zayif: [9.6, 7.6],
    arkadas: [A(18.4, 2.1), A(30.4, 13.1), A(25, .9), A(18.4, 6.4)], yildiz: [[5, 5.4], [16.6, 11.2], [24.4, 7.6]],
    blok: [
      q('tahta', 'kutu', 18.4, 0, 1.6, 1.2), q('tahta', 'sutun', 16.6, 0, .7, 4.6), q('tahta', 'sutun', 20.2, 0, .7, 4.6), q('tas', 'kalas', 18.4, 4.6, 5.2, .6),
      q('tahta', 'sutun', 16.9, 5.2, .6, 2.6), q('tahta', 'sutun', 19.9, 5.2, .6, 2.6), q('tahta', 'kalas', 18.4, 7.8, 4.4, .45), q('tahta', 'ucgen', 18.4, 8.25, 3.2, 1.6),
      q('tas', 'sutun', 23.6, 0, .5, 2.4), q('tas', 'sutun', 26.4, 0, .5, 2.4), q('tas', 'kalas', 25, 2.4, 3.8, .4), q('tas', 'ucgen', 25, 2.8, 2.6, 1.4),
      q('tas', 'kutu', 30.4, 0, 5, 6, S), q('tas', 'kutu', 30.6, 6, 4, 5.5, S), q('tas', 'kalas', 30.2, 11.5, 5.4, .7, S), q('tahta', 'sutun', 28.9, 12.2, .5, 2.4), q('tahta', 'sutun', 31.9, 12.2, .5, 2.4), q('tahta', 'kalas', 30.4, 14.6, 4, .4), q('tahta', 'ucgen', 30.4, 15, 3, 1.6)],
    duzenek: [{ t: 'sarmasik', x: 9.6, y: 13.4, boy: 5.2 }, { t: 'sarmasik', x: 20.2, y: 17, boy: 5, guc: 13 }, { t: 'hortum', x: 9.2, a: 0, boy: 16, sure: 1.6 }],
    kamera: { sag: 33.5 }, cozum: [{ aci: 0, guc: .6 }, { aci: 62.5, guc: 1 }, { aci: 35, guc: .9 }, { aci: 0, guc: .6 }], cozum3: [{ aci: 0, guc: .6 }, { aci: 62.5, guc: 1 }, { aci: 35, guc: .9 }, { aci: 0, guc: .6 }] });
})();
