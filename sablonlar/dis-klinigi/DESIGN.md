# Diş Kliniği Şablonu — Tasarım Sistemi

Referans ton: apple.com, studiofreight.com, locomotive.ca. Kaynak dosyalar: `stil.css`, `sayfa.mjs`, `ARASTIRMA.md`.

## 1. İlkeler
1. Sakin ve ölçülü: bol boş alan, az öğe, tek vurgu rengi.
2. Gerçek veri sahnedir: Google yorumu, puan, saat ve fotoğraf süs değil içeriktir.
3. Her bölüm tek imza hareketi taşır; hareket anlamı güçlendirir, dikkat dağıtmaz.
4. Veri yoksa bölüm sessizce düşer; uydurma rakam, rozet, "20+ yıl" iddiası yazılmaz.
5. Jenerik şablon, Dribbble ya da "yapay zekâ yaptı" görünümü yok.

## 2. Renk (`:root` değişkenleri)
| Değişken | Hex | Kullanım |
|---|---|---|
| `--kagit` | `#EEECE7` | Sayfa zemini, alıntı ve galeri bölümü |
| `--kagit2` | `#E4E1DA` | Foto yer tutucu, saat çizgisi, `.dg--cizgi` hover |
| `--yuzey` | `#D5DED8` | Soluk adaçayı yüzey (yardımcı) |
| `--murekkep` | `#131614` | Ana metin, `.dg--koyu` zemin, sabit çubuk |
| `--ikincil` | `#565C58` | İkincil metin, etiket, altyazı |
| `--cizgi` | `rgba(19,22,20,.14)` | İnce ayırıcı çizgiler |
| `--koyu` | `#0C0E0D` | Hero, tedavi sahnesi, kapanış, demo bandı |
| `--koyu2` | `#151917` | Koyu yüzeyde ikinci kat |
| `--acik` | `#F4F3EF` | Koyu zeminde metin, yorumlar bölümü zemini |
| `--vurgu` | `#0E3B35` | Odak halkası, `.dg--koyu` hover, harita iğnesi |
| `--vurgu-acik` | `#8FB5AA` | Koyu zeminde "açık" durum noktası |

Kontrast oranları kodlamada ÖLÇÜLECEK (henüz ölçülmedi). Altın, pirinç, medikal mavi, gradyan yok.

## 3. Yazı
- Aile: **Host Grotesk** (OFL, değişken 300–800, latin + latin-ext, `font-display:swap`). Yedek: `ui-sans-serif, system-ui`.
- Ağırlıklar: gövde 400, başlık ve düğme 500, klinik adı 600.
- Gövde: 17 px (520 px altı 16 px), satır 1.55.
- h1 (`--h1`): hero'da ad uzunluğuna göre `sayfa.mjs` hesaplar; ağırlık 500, satır .9, aralık -.05em, en çok 16ch.
- h2 (`.h2`): `clamp(40px,6.2vw,104px)`, satır .96, aralık -.045em.
- Alıntı: `clamp(30px,4.6vw,76px)`, satır 1.06, aralık -.035em.
- Etiket (`.etiket`): 12 px, büyük harf, aralık .14em, ağırlık 500, tabular rakam.
- Kart başlığı: `clamp(28px,2.6vw,42px)`. Alt metin 13–16 px.
- Newsreader / Geist Mono şu an kullanılmıyor; eklenirse OFL ve ölçülü olmalı.

## 4. Boşluk ve ızgara
- `--kenar: clamp(20px,4.6vw,72px)` yan boşluk; `--azami: 1520px` (`.kap` ortalar).
- Izgara 12 sütun (`.izgara`, `.giris`), aralık `clamp(12px,1.6vw,24px)`. 900 px altı 6 sütun, tek sütuna iner.
- Bölüm dikey boşluğu `clamp(96px,12vw,180px)`.
- Köşe: foto 10–18 px, kart 20–22 px, düğme tam yuvarlak (999px).

## 5. Bileşenler
- **Düğme `.dg`:** yükseklik 52 px (mobil 48), 15 px/500, yuvarlak, mıknatıslı (`data-miknatis`).
  - `.dg` varsayılan: `--acik` zemin, koyu metin (koyu zeminde birincil CTA).
  - `.dg--hat`: saydam, 1 px açık çizgi; koyu zeminde ikincil.
  - `.dg--koyu`: `--murekkep` zemin; hover `--vurgu`.
  - `.dg--cizgi`: saydam, `--cizgi` kontur; açık zeminde ikincil.
- **Etiket `.etiket`:** mono hissi veren küçük büyük harf satırı; `<b>` ile vurgu.
- **Kart `.kart`:** tedavi sahnesinde; yarı saydam açık yüzey, 1 px iç çizgi, no + başlık + 1 cümle. İkon yok.
- **Yorum kartı `.yorum`:** `--kagit` zemin, 20 px köşe, en çok 9 satır; altta kısaltılmış ad + tarih + puan.
- **Saat tablosu `.saatler`:** 15 px, tabular rakam, satır çizgili; bugünün satırı (`.bugun`) kalın ve koyu.
- **Sabit çubuk `.cubuk`:** alt ortada hap; `rgba(19,22,20,.86)` + blur; hero geçilince kayarak girer. En çok 3 CTA (ara, WhatsApp, yol).
- **Demo bandı `.bant`:** en üstte, koyu, 12,5 px.

## 6. Görsel kuralları
- Yalnızca işletmenin kendi Google fotoğrafları. Stok yok, yapay zekâyla büyütme yok.
- Biçim: AVIF + WebP `srcset` (`resim()` üretir), `width/height` yazılı, hero dışında `loading="lazy"`.
- Yer tutucu: her `<img>` bulanık küçük sürümü arka plan olarak taşır (`f.bulanik`).
- Sabit oranlar: 3:2 yatay, 4:5 dikey; `object-position` ile kırp. Asıl çözünürlükten büyük gösterme.
- Künye: her fotoğrafa "N°03 — Muayene odası" tarzı kısa altyazı.
- Atmosfer yuvaları (yalnız koyu bölümlerde, `aria-hidden`, boş `alt`): `atmosfer-1` tedavi sahnesi (%55 opaklık), `atmosfer-2` kapanış, `hero-yedek` fotoğrafsız hero. İstemler: `GORSEL-ISTEMLERI.md`.

## 7. Hareket sistemi
Kurallar (zorunlu):
- **GSAP ScrollTrigger:** scrub, parallax ve pin için. **SplitText:** başlık açılışı. **Lenis:** yumuşak kaydırma, ölçülü.
- Easing: `cubic-bezier(0.25,0.1,0.25,1)` (`--ease`) ya da `power3.out`.
- Süre 0,3 sn altı YASAK; tipik 0,6–1,2 sn. Bounce ve elastic YASAK.
- Yalnızca `transform`, `opacity`, `clip-path` animasyonu.
- Mıknatıslı CTA: `[data-miknatis]` imleç yaklaşınca düğmeyi birkaç piksel çeker; yalnız düğmede uygulanır.
- Sinematik yükleyici: klinik adı + ince çizgi dolumu (~1,1 sn), sonra perde açılır; en geç 2,4 sn'de kendiliğinden kalkar.
- `prefers-reduced-motion: reduce`: yükleyici yok, animasyon ve geçiş kapalı, alıntı kelimeleri tam opak, foto ölçeği 1, JS kaydırma ve mıknatıs kurulmaz.

Bölüm başına imza hareket:
| Bölüm | Hareket |
|---|---|
| Yükleyici | Çizgi dolar, ad yukarı kayarak çözülür |
| Hero | SplitText ile başlık satır satır açılır, foto yavaş ölçek parallax |
| Alıntı sahnesi | Pin + kelimeler %16'dan %100 opaklığa sırayla netleşir (scrub); sonra puan belirir |
| Tedavi sahnesi | Pin + kartlar yatay kayar, ilerleme çizgisi `scaleX`, atmosfer parallax |
| Galeri | Foto `scale(1.12)`'den 1'e (scrub), çerçeve içinde parallax |
| Yorumlar | Puan dağılımı çubukları `scaleX` ile dolar; sol sütun sticky |
| Ziyaret | Bağlantı alt çizgisi soldan çizilir; harita hover'da %3 büyür |
| Kapanış | Telefon numarası SplitText ile açılır, mıknatıslı |
| Sabit çubuk | Hero geçilince alttan kayar |

Rakam sayma animasyonu yok; sayılar düz yazılır.

## 8. Erişilebilirlik
- Odak halkası: `:focus-visible` 2 px `--vurgu`, 3 px boşluk; hiçbir öğede kaldırılmaz.
- Atla bağlantısı (`.atla`) ilk odak noktasıdır, `#icerik`'e gider.
- Kontrast: gövde ve etiket en az 4,5:1 hedef; `--ikincil` ve koyu zeminde %55 beyaz metin kodlamada ÖLÇÜLECEK.
- Dokunma hedefi en az 44 px. Dil `lang` ile işaretlenir. Süs görselleri `aria-hidden`.
- Metin yalnız renkle anlatılmaz; "açık/kapalı" durumu yazıyla da verilir.
- Hareket kapatma: bölüm 7'deki `prefers-reduced-motion` kuralı.

## 9. Demo güvenliği
- Üstte demo bandı her zaman görünür (`data-demo-bant`); işletme adı bandda yazar.
- `noindex, nofollow` ve `googlebot noindex` etiketi; yalnızca `olcum` modunda kalkar.
- Form yok: iletişim yalnızca `tel:`, WhatsApp ve harita bağlantısıdır; veri toplanmaz.
- Demo kaydı `yayinda:false` ile açılır; müşteri onayından önce canlıya alınmaz. Kaldırılan site `kaldirildi()` sayfasına döner.
- Yorum ve puan Google'dan alıntıdır; kaynak yazılır, ad kısaltılır.

## 10. Yasaklar
- Altın / pirinç / "lüks" palet, serif + siyah zemin kombinasyonu.
- Neon, aurora, partikül, glitch, dönen küre, 3D diş modeli.
- İmleci izleyen görsel (mıknatıslı düğme hariç, o düğmeyi çeker).
- Stok fotoğraf, gülen model, diş ikonu, ikonlu kart ızgarası.
- Mavi-beyaz "medikal" palet, glassmorphism süsü, otomatik dönen karusel.
- Bounce, elastic, 0,3 sn altı süre, `width/height/top/left` animasyonu.
- Jenerik slogan, uydurma rakam, emoji, yıldız kalabalığı.
- Dribbble / jenerik şablon / "yapay zekâ yaptı" görünümü.
