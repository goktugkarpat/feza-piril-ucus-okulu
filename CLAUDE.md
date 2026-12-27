# Feza-Pırıl Uçuş Okulu: Kurtarma Ekibi – bu oyuna özel kurallar

Üst klasördeki `CLAUDE.md` geçerlidir. 24 Aralık 2026'da baştan yapıldı: sapan + devrilen kuleler + uçuş, 6 dünya × 5 = 30 bölüm. 25 Aralık 2026'da 7–12. dünyalar eklendi (31–60): çeşitlilik ve yeni düzenekler, ama 5 yaşa göre (ebeveyn). 27 Aralık 2026'da 13–20. dünyalar eklendi (61–100), aynı kalite şartıyla (ebeveyn). Eski 50 bölümlük oyunun kodu yalnız git geçmişindedir.

## Ebeveynin istekleri (bozma)
- Eski oyun "çok çabuk bitti, çok yardımcı oluyordu, çok dümdüzdü, bütün bölümler birbirine benziyordu". Yeni oyunda her bölümün tek cümlelik ayrı bir **fikri** vardır (`fikir`); hiçbir ikisi aynı kule ya da aynı çözüm değildir.
- "Hem kule devirmek, arkadaşlar kurtulsun, hem uçmak olsun, yıldızlar toplansın." Havadayken **hiçbir dokunma istenmez**; kanat çırpma yok.
- **Yalnız Pırıl uçar.** Başka uçucu, özel güç, ikinci dokunuş yok. Bilbo uçmaz; piknik örtüsünde bekler. Sapanı **Feza** çeker.
- "Iskalayınca ceza ya da üzücü bir şey olmasın, baştan denesin. Biraz düşünsün." Uçuş hakkı bitince kule kendini yeniden kurar; kimse üzülmez.
- Yardım az: yolun yalnız ilk %35'i noktalı, son atışın izi soluk kalır. Mıknatıs ve büyüyen isabet alanı yok. 3 kayıptan sonra Feza zayıf yeri gösterir ve ipucu eli bir kez çıkar; 5'ten sonra örnek yay. İpucu eli bunun dışında yalnız 1. bölümde görünür.
- Grafik ölçütü Meyve Şöleni ve Dinozor Vadisi'ndeki dinozorlardır: boyalı, dolgun, ince mürekkep çizgili, iri parlak gözlü. Düz vektör, çıkartma, köşeli yaprak, plastik 3B, bıkkın yarım göz yok.
- Ekranda oyunun adı ve rakamlar dışında yazı yok. Korku, böcek, silah, kötü karakter, ağlayan yüz yok. Çocuğun gerçek fotoğrafı kullanılmaz.
- iPad'in üst ve alt şeridinde dokunulacak bir şey olmaz (`MV.guvenli`, denemek için `?serit`).

## Dosyalar
Klasik `<script>`, ad alanı `MV`. Sıra: `index.html` → `lib/three.js`, `src/cekirdek.js`, `src/yukle.js` (gerisinin listesi).
- **Motor:** `cekirdek.js` (olay hattı, döngü, model yükleme, internetsiz kayıt), `goruntu.js` (boya, mürekkep çizgisi), `kamera.js`, `fizik.js` + `kati.js` (belirlenimci fizik: aynı çekiş hep aynı sonuç), `sapan.js`, `oyun.js` (akış), `hiz.js` (yalnız iPad'de hafifletme).
- **Görünüş:** `blok.js`, `duzenek.js` (mantar, rüzgâr, ip, kapı, halka…), `efekt.js`, `yer_<dünya>.js`, `kar_<ad>.js` + `model/<ad>.js`.
- **Ek düzenekler (7–20. dünya):** fizik `duz7.js`…`duz12.js` (`MV.DUZ[t] = {kur, adim, carp}`), görünüş `gor7.js`…`gor12.js` (`MV.duzenek.YAP[t]`), olay `duzenek {t, ne}`. 7 araba, yayli · 8 kabarcik, balina · 9 gayzer, kaydirak · 10 gezegen (+ `veri.cekim`) · 11 dolap, cekic · 12 buyut, degnek. 13 degirmen, makara · 14 nilufer, su · 15 davul, trompet · 16 sarmasik, hortum · 17 kutuk, palamut · 18 bambu, fener · 19 disli, bant · 20 hediye, havai (`duz13.js`…`duz20.js`, `gor13.js`…`gor20.js`). Hareketliler yalnız Pırıl uçarken ilerler. 100. bölüm sekiz yeni dünyanın düzeneklerini birlikte kullanır: `duz13`–`duz20` değişirse 100 de denenmeli.
- **Bölümler:** `bolum1.js`…`bolum20.js`, denetim kapısı `bolumler.js`.
- **Arayüz:** `src/arayuz.js`, `arayuz.css`, `resim/`, `icons/`. Yükleme ekranı `index.html` içinde gömülüdür.
- **Harita:** üst şeritte yalnız yakın dünyalar büyük yuvarlaktır ve harita ile kayar; kitap düğmesi 20 dünyayı kaydırmasız tek ekranda gösteren albümü açar (yatay 5×4, dikey 4×5, telefon 7×3). Haritada yalnız bulunulan dünya ve komşularının resimleri yüklenir.
- **Ses:** `src/ses.js`; `sesler/anlatici.js` (`gen_voice.py` üretir), `sesler/efekt.js`, `efekt2.js` (31–60), `efekt3.js` (61–100, `sesler/uretim/efekt3.py`; ikisi de gerektiğinde yüklenir) ve `muzik_*.js` (`sesler/uretim/`). Yeni düzenek ya da arkadaş sesi eklenince `ses.js`'teki EKD, EKA ve DZ listelerine yazılır.
Olay adları: `bolum cek birak ucus tepe carp kir zipla ruzgar portal dugme kopar yildiz pop indi sakin siradaki tekrar kurtuldu dunyaBitti yardim cokus` ve düğmelerden `basla menu durdur devam harita sonraki yeniden ayar arayuz`.

## Bölüm yazarken
- `{no, dunya, biyom, fikir, ucus, arkadas, yildiz, blok, duzenek, cozum, soz}`. Fizik ayarı ya da blok değişirse 100 bölümün hepsi yeniden denenmeli: tarayıcısız `node tools/dene.js 1-100 --cocuk 40` (birkaç aralığa bölüp yan yana), oyunda `MV.bolumDenetle(no)` (sorun listesi), `MV.dene(no)` (yazılı çözüm), `MV.cocuk(no, 40)` (kaç turda bitiyor).
- Hedef: 1. dünya 1 tur, 2. dünya 2, 3–4. dünya 2–3, 5–6. dünya 3–4 tur; 7–20. dünyada ilk bölüm 1–2, ortadakiler 2–3, sonuncu 3 tur; hiçbirinde "hiç bitiremeyen" %10'u geçmesin. 27 Aralık 2026'da ebeveyn 76 ile 81–100'ü zorlaştırttı (çoğunda uçuş hakkı azaltıldı); bu bölümler yeniden kolaylaştırılmasın.
- `soz` düşündürür, çözümü söylemez. Kayıtlı anahtar yazılmamışsa `ses.js`'teki `FIKIR` listesi kullanılır.

## Kayıt
`localStorage`: `pirilKurtarma1` (açık bölüm, en iyi yıldızlar, ses ayarı) ve `pirilSoz` (bir kez söylenen tanıtımlar). Eski oyunun `feza_piril_ucus_…` anahtarlarına dokunulmaz. `?sessiz` iken hiçbir şey kaydedilmez.

## İnternetsiz çalışma
Dosya değişince `python3 tools/sw_uret.py` (`yayinla.command` kendisi yapar). Oyunun adı ve adresi 25 Aralık 2026'da `feza-piril-ucus-okulu` oldu (ebeveyn), önbellek öneki bilerek eski kaldı. Önek `piril-ucus-okulu-` eski oyunla aynıdır: güncellenen iPad'de eski önbellek silinir, öteki oyunlarınkine dokunulmaz. Biçem dosyasının adı bu yüzden `arayuz.css`: eski sürüm `style.css`'i kendi önbelleğinden verip yeni ekranı bozardı.

## Denemek
`index.html?sessiz&sw0` her zaman sessiz. `&atla` menüyü geçer, `&bolum=N`, `&oto` yazılı çözümü oynar, `&acik=N` N. bölüme kadar açık, `&hepsi` hepsi açık, `&harita` haritayla başlar, `&ipad` / `&pc` ayarı zorlar, `&serit` şeritleri gösterir, `&acilis` yükleme ekranını gösterir, `&denetle` gölgelendirici hatalarını yazar. `&seskayit`: sesi hoparlöre vermeden çalıştırır, `MV.ses.gunluk` söylenenleri tutar.
Boylar: 1366×1024 (esas), 1194×834, 844×390, 834×1194.
Yayın yalnız ebeveyn "yükle" deyince: `yayinla.command` (depo `goktugkarpat/feza-piril-ucus-okulu`, doğrudan `main`).
