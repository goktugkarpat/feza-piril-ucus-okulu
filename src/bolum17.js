/* Dünya 17 · guz (sonbahar ormanı) · bölüm 81–85: içi boş kütük · palamut yağmuru · kapıyı palamutlar açsın · hangi baca nereye? · büyük meşe kalesi. Sahibi: bolum17. Düzenekleri: duz17.js */
(function () {
  'use strict';
  /* q: bloğun x'i ve ALT kenarı verilir; merkez hesaplanır */
  const q = (m, b, x, alt, w, h, ek) => Object.assign({ m, b, x, y: +(alt + (h || w) / 2).toFixed(3), w, h: h || w }, ek), S = { sabit: 1 }, T = (x, y) => ({ tur: 'sincap', x, y });
  const ekle = v => (MV.bolumler = MV.bolumler || []).push(Object.assign({ dunya: 17, biyom: 'guz', ucus: 3, soz: 'b' + v.no }, v));

  /* 81 · KÜTÜK TÜNEL: kaya saçağın altına yalnız kütükten geçilir */
  ekle({ no: 81, fikir: 'Kaya duvarın içinden dev bir kütük geçiyor, içi boş: ağzına uç, öbür ucundan sincabın evine fırla. Kaya damın üstünde de bir sincap var: ona yukarıdan aşırt.', zayif: [7, 5],
    arkadas: [T(19.6, .9), T(19.6, 11.7)], yildiz: [[3.6, 4.4], [16.7, 3], [18, 12.6]],
    blok: [
      q('tas', 'kutu', 13, 0, 1.8, 1.55, S), q('tas', 'sutun', 13, 4.5, 1.8, 5.5, S), q('tas', 'kalas', 17.8, 10, 11.4, .8, S),
      q('tahta', 'sutun', 18, 0, .6, 3.8), q('tahta', 'sutun', 21.2, 0, .6, 3.8), q('tahta', 'kalas', 19.6, 3.8, 4.6, .5),
      q('tahta', 'sutun', 18.2, 4.3, .5, 2.2), q('tahta', 'sutun', 21, 4.3, .5, 2.2), q('tahta', 'kalas', 19.6, 6.5, 4.2, .45), q('tahta', 'ucgen', 19.6, 6.95, 3.4, 1.9)],
    duzenek: [{ t: 'kutuk', x: 7, y: 5, a: 166, x2: 14.9, y2: 3, a2: 0 }], cozum: [{ aci: 24, guc: .9 }, { aci: 61, guc: .85 }], cozum3: [{ aci: 46, guc: 1 }, { aci: 24, guc: .9 }] });

  /* 82 · PALAMUT YAĞMURU */
  ekle({ no: 82, ucus: 2, fikir: 'Ev taş duvarla meşenin arasında: ağacı sars, koca palamutlar damı delip içeri insin. Duvarın üstündeki kulübeye ayrıca uç.', zayif: [19.6, 11],
    arkadas: [T(19.4, .9), T(14.8, 8.1)], yildiz: [[8, 9.5], [14.8, 12.4], [25.5, 7]],
    blok: [
      q('tas', 'kutu', 14.8, 0, 2.6, 3.6, S), q('tas', 'kutu', 14.8, 3.6, 2.6, 3.6, S), q('tahta', 'sutun', 13.7, 7.2, .4, 2.2), q('tahta', 'sutun', 15.9, 7.2, .4, 2.2), q('tahta', 'kalas', 14.8, 9.4, 3, .4), q('tahta', 'ucgen', 14.8, 9.8, 2.6, 1.4),
      q('tahta', 'sutun', 17.5, 0, .6, 3), q('tahta', 'sutun', 21.1, 0, .6, 3), q('tahta', 'kalas', 19.3, 3, 4.6, .5), q('tahta', 'kutu', 18.2, 3.5, 1.1, 1.1), q('tahta', 'kutu', 20.4, 3.5, 1.1, 1.1), q('tahta', 'kalas', 19.3, 4.6, 4, .45)],
    duzenek: [{ t: 'palamut', x: 19.4, y: 11, w: 5, n: 3, yon: 1, yuz: 6.9 }], cozum: [{ aci: 50, guc: .95 }, { aci: 38, guc: .85 }], cozum3: [{ aci: 53, guc: .91 }, { aci: 47, guc: .82 }] });

  /* 83 · PALAMUT ANAHTAR: düğmenin deliği dar, Pırıl sığmaz palamut sığar */
  ekle({ no: 83, fikir: 'Kütüğün ağzı kapalı, düğmesi daracık bir delikte: meşeyi sars, yuvarlanan palamut deliğe girip düğmeye bassın; kapı açılınca kütüğe dal.', ucus: 4, zayif: [13.4, 10.5],
    arkadas: [T(24, .9), T(17.5, 8.4)], yildiz: [[4.6, 5.4], [21.3, 2.6], [15.4, 13.2]],
    blok: [
      q('tas', 'kutu', 17.6, 5.95, 2.6, 1.5, S), q('tas', 'sutun', 19.9, 4.1, 1, 4.1, S), q('tas', 'sutun', 28, 0, 1, 8.2, S), q('tas', 'kalas', 24, 8.2, 9.4, .6, S),
      q('tahta', 'sutun', 22.5, 0, .6, 3), q('tahta', 'sutun', 25.5, 0, .6, 3), q('tahta', 'kalas', 24, 3, 4.4, .5), q('tahta', 'kutu', 23.2, 3.5, 1.4, 1.4), q('tahta', 'kutu', 24.8, 3.5, 1.4, 1.4), q('tahta', 'ucgen', 24, 4.9, 3, 1.7), q('tas', 'ucgen', 24.4, 8.8, 5, 2.4, S)],
    duzenek: [{ t: 'palamut', x: 13.6, y: 9.4, w: 4.6, n: 3, yon: 1, it: 2.4, govde: false }, { t: 'dugme', x: 18.3, y: 5, a: 180, r: .75, id: 1 }, { t: 'kutuk', x: 8.8, y: 5, a: 166, x2: 20.2, y2: 2.6, a2: 0, z: 1.1, temiz: 3.6 }, { t: 'kapi', x: 7.2, y: 5.4, w: .6, h: 3.6, id: 1, dy: 3.8 }], cozum: [{ aci: 50, guc: .85 }, { aci: 20, guc: .9 }], cozum3: [{ aci: 46, guc: .97 }, { aci: 20, guc: .9 }] });

  /* 84 · HANGİ KÜTÜK NEREYE? */
  ekle({ no: 84, fikir: 'İki kütük birbirine dolanmış: biri mahzene iner, öteki seni geri fırlatır. Hangi ağız nereye çıkıyor? Gözünle izle.', ucus: 3, zayif: [10.8, 8.6],
    arkadas: [T(23.6, .9), T(23.6, 5.3)], yildiz: [[6.2, 7.2], [20.6, 2.5], [15.6, 13.2]],
    blok: [
      q('tas', 'sutun', 20, 4, 1, 6, S), q('tas', 'sutun', 27.6, 0, 1, 10, S), q('tas', 'kalas', 23.8, 10, 9.4, .7, S), q('tas', 'ucgen', 23.8, 10.7, 6.4, 3, S),
      q('tahta', 'sutun', 22, 0, .6, 3.8), q('tahta', 'sutun', 25.2, 0, .6, 3.8), q('tahta', 'kalas', 23.6, 3.8, 4.8, .5), q('tahta', 'kutu', 22, 4.3, 1.3, 1.3), q('tahta', 'kutu', 25.2, 4.3, 1.3, 1.3), q('tahta', 'kutu', 22, 5.6, 1.1, 1.1), q('tahta', 'kutu', 25.2, 5.6, 1.1, 1.1), q('tahta', 'kalas', 23.6, 6.7, 4.6, .45)],
    duzenek: [{ t: 'kutuk', x: 10.4, y: 9, a: 155, x2: 19.4, y2: 2.55, a2: 0, r: 1.5, z: 1 }, { t: 'kutuk', x: 9, y: 3.8, a: 175, x2: 17.2, y2: 9.8, a2: 105, z: -.8 }], cozum: [{ aci: 46, guc: .85 }], cozum3: [{ aci: 8, guc: .9 }, { aci: 46, guc: .85 }] });

  /* 85 · BÜYÜK MEŞE KALESİ */
  ekle({ no: 85, fikir: 'Büyük meşe kalesi: meşe kalenin içinde büyümüş, yanına yalnız kütükten varılır; palamutları mahzeni açar. Damda bir yuva, uzaktaki gözcü kulesinde bir yuva daha: hangi uçuş nereye?', ucus: 3, zayif: [8, 5.2],
    arkadas: [T(20.3, .9), T(20.3, 4.4), T(16.9, 12.3), T(24.2, 15.15)], yildiz: [[4.4, 5.2], [9.4, 11.6], [20.6, 13.2]],
    blok: [
      q('tas', 'sutun', 15.4, 0, 1.2, 3.3, S), q('tas', 'sutun', 15.4, 6.6, 1.2, 4, S), q('tas', 'kalas', 20.4, 10.6, 11.4, .8, S),
      q('tahta', 'sutun', 18.6, 0, .6, 3), q('tahta', 'sutun', 22, 0, .6, 3), q('tahta', 'kalas', 20.3, 3, 4.6, .5),
      q('tahta', 'sutun', 15.6, 11.4, .5, 2.2), q('tahta', 'sutun', 18.2, 11.4, .5, 2.2), q('tahta', 'kalas', 16.9, 13.6, 3.6, .45),
      q('tas', 'sutun', 25.5, 0, 1.2, 10.6, S), q('tahta', 'sutun', 22.9, 11.4, .5, 2.4), q('tahta', 'sutun', 25.5, 11.4, .5, 2.4), q('tahta', 'kalas', 24.2, 13.8, 3.8, .45), q('tahta', 'sutun', 22.9, 14.25, .5, 2.2), q('tahta', 'sutun', 25.5, 14.25, .5, 2.2), q('tahta', 'kalas', 24.2, 16.45, 3.6, .45), q('tahta', 'ucgen', 24.2, 16.9, 3, 1.7)],
    duzenek: [{ t: 'kutuk', x: 8, y: 5.2, a: 170, x2: 16.4, y2: 4.9, a2: 4, r: 1.3 }, { t: 'palamut', x: 20.4, y: 8, w: 4.8, n: 3, yon: 1, yuz: 5 }], cozum: [{ aci: 24, guc: .9 }, { aci: 49, guc: 1 }] });
})();
