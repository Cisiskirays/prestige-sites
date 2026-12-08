# Diş kliniği şablonu v3 — tasarım sistemi

Kaynaklar:
- Araştırma: `kuyruk/calisma/0039/ARASTIRMA.md` (galzura-social). İncelenenler: Aventura Dental Arts, KU64, Zahnärzte am Schottenring, zahnarztzentrum.ch, Dentakay ve 8 Mobbin örneği.
- Kod: `stil.css` (ölçüler), `sayfa.mjs` (yapı), `istemci.js` (davranış), `metin/<dil>.json` (sabit metinler), `tedaviler.mjs` (10 tedavi, görsel eşleşmesi).

## 1. İlkeler
- **Sakin, klinik, editoryal:** sıcak porselen zemin, tek koyu yeşil vurgu, ince çizgiler. Gradyan, cam efekti, eğik kart, emoji ve süs ikonu yok.
- **Derinlik:** her tedavinin kendi sayfası var. Sayfada nedir, kimler için, adım adım süreç, süre/seans, yurt dışı hasta notu, tedavi sonrası, SSS, ilgili tedaviler ve randevu çağrısı bulunur.
- **Dürüstlük:** fiyat yazılmaz ("muayenede netleşir"). "Garanti" sözü kullanılmaz. Öncesi/sonrası görsellerinin hepsinde "Temsilî görsel" notu durur. Kliniğin sunduğu belli olmayan hizmet "kliniğe sorun" diye yazılır.
- **Okunurluk önce gelir.** Yaşlı hasta da okuyabilmeli:
  - Gövde en az 17 px.
  - Menü masaüstünde 17 px, telefon çekmecesinde en az 20 px.
  - Dokunma alanları en az 48 px.

## 2. Renk (kontrast zemin #F5F2EC üzerinde)
| Belirteç | Değer | Kullanım | Kontrast |
|---|---|---|---|
| `--zemin` | #F5F2EC | sayfa | — |
| `--ton` | #ECE7DF | ikincil bölüm zemini | — |
| `--yuzey` | #FCFBF8 | kart, kutu | — |
| `--murekkep` | #121716 | metin | 16,2:1 |
| `--ikincil` | #4C5553 | açıklama metni | 6,9:1 |
| `--vurgu` | #1E4A45 | düğme, bağlantı, etiket | 8,9:1 (beyaz yazı 9,9:1) |
| `--vurgu-acik` | #E2EAE6 | not kutusu, yer tutucu | — |
| `--dikkat` | #8A4F0F | "önce hekimle konuşun" ikonu | 5,9:1 |
| `--koyu` / `--koyu-yazi` | #0F1514 / #ECE8E1 | koyu bölümler, alt bilgi | 15,1:1 |
| `--koyu-ikincil` | #A7B0AD | koyu bölümde açıklama | 8,3:1 |

Marka renkleri yalnız iletişim çarkında kullanılır: WhatsApp yeşili, Instagram gradyanı ve Ara düğmesinin kırmızısı.

## 3. Yazı
- **Başlık:** Source Serif 4, optik boy değişken, ağırlık 400. Latin, latin-ext ve Kiril karakterlerini kapsar.
- **Gövde:** Onest, değişken. Latin, latin-ext ve Kiril karakterlerini kapsar.
- **Arapça:** başlık Noto Naskh Arabic, gövde Noto Sans Arabic. Metin içindeki Latin harfler (ör. klinik adı) Source Serif 4 / Onest ile çizilir.
- **Yükleme:** dosyalar `/_v2/ortak/` altında, unicode-range ile alt kümelere bölünmüş. Sayfanın dilindeki ilk dosyalar önden yüklenir (preload).

| Öğe | Masaüstü | Telefon | Satır yüksekliği |
|---|---|---|---|
| H1 ana sayfa (ad uzunluğuna göre) | 88 / 72 / 58 px | 44 / 38 / 30 px | 1,12 (Arapça 1,55) |
| H1 iç sayfa | 56 px | 32 px | 1,12 (Arapça 1,55) |
| H2 | 42 px | 28 px | 1,18 (Arapça 1,55) |
| Kart başlığı | 26 px | 22 px | 1,25 |
| H4 (sans 600) | 20 px | 20 px | 1,35 |
| Gövde | 18 px | 17 px | 1,65 (Arapça 1,85) |
| Giriş paragrafı | 19–20 px | 18 px | 1,6 |
| Menü | 17 px / 500 | çekmece 28 px ve alt bağlantılar 20 px | — |
| Üst etiket (büyük harf, +0,08em; Arapçada yok) | 15 px / 600 | 15 px | 1,4 |
| Not, kaynak, "Temsilî görsel" | 14–15 px | 14–15 px | 1,55 |

**Alt uzantı kuralı:**
- Başlıkların hiçbir atasında `overflow:hidden` ya da kırpma yok.
- Satır yüksekliği en az 1,12; maskeli satır animasyonu yok.
- Bu kural `kuyruk/calisma/0039/betik/olc.mjs` ile her sayfada ölçülür:
  - kırpan ata kontrolü,
  - eksik glif kontrolü,
  - üç nokta ve satır kesme kontrolü.

## 4. Izgara ve boşluk
- **Kap:** en çok 1240 px. Kenar boşluğu `clamp(20px, 5vw, 48px)`. Okuma sütunu en çok 780 px.
- **Bölüm aralığı:** `clamp(72px, 9vw, 128px)`, sıkı bölümde 40–72 px.
- **Kart aralığı:** 16–28 px.
- **Köşe:** her yerde 6 px. Yuvarlak yalnız ikon düğmelerinde, zaman çizelgesi numarasında ve iletişim çarkında.
- **Tedavi sayfası** (1024 px ve üstü):
  - 250 px sabit içindekiler sütunu ve altında randevu kartı,
  - içerik sütunu en çok 780 px.
  - Altında tek sütun.
- **Ana sayfadaki 10 tedavi:**
  - 1100 px ve üstünde 4 sütun; son iki kart yatay ve geniş, yetim kart yok.
  - 640–1099 px'te 2 sütun.
  - Telefonda satır kartı: 112 px görsel ve ad.
- **Görsel oranları:**
  - kahraman 5:4 (telefonda 4:3),
  - kart 3:2,
  - öncesi/sonrası 3:2,
  - klinik fotoğrafı her yerde 4:3.
  - Fotoğrafın odak noktası işletme JSON'undaki `fotoDuzen` alanıyla ayarlanır.

## 5. Bileşenler
- **Üst çubuk:** yapışkan, 72 px (telefonda 64 px). Klinik adı, 5 bağlantı, dil seçici (TR/EN/AR/RU kısaltması ve açılınca dilin kendi adı) ve "Randevu al" düğmesi. 1200 px altında "Menü" düğmesi tam ekran çekmeceyi açar (`<dialog>`).
- **Öncesi/sonrası:** yatay sürüklenen karşılaştırma (dikey kaydırmayı bozmaz). 46 px tutamak, klavyeyle `range` olarak kullanılır. Etiket çipleri ve altında "Temsilî görsel" notu var.
- **Klinik vitrini:** sabit 4:3, numaralı ve açıklamalı. Sıra: dış cephe → karşılama → muayene → ekipman → ekip. Ana sayfada yatay kaydırılır, klinik sayfasında ızgara olarak dizilir. Fotoğrafa dokununca tam ekran ışık kutusu açılır.
- **Zaman çizelgesi:** 56 px numara dairesi, 1,5 px bağlantı çizgisi, üstte zaman etiketi.
- **SSS:** `<details>`, en az 64 px satır, +/− ikonu, FAQPage JSON-LD.
- **İletişim çarkı:** Gasthaus Krone `ContactWheel` bileşeninin birebir sade JS hâli.
  - 64 px disk, LTR'de sol altta, Arapçada sağ altta.
  - Fareyle üzerine gelince açılır, dokununca ekran ortasında açılır, klavyede Enter/oklar/Esc ile kullanılır.
  - Segmentler WhatsApp, Ara, Instagram, Yol tarifi ve Randevu; yalnız var olan kanallar gösterilir.
  - Altında bir denetim kalırsa geri çekilir.
  - Eski "Ara / Yol tarifi" alt çubuğu kaldırıldı.

## 6. Hareket
- Yalnız CSS geçişleri kullanılır: 0,3–0,6 sn, `cubic-bezier(.215,.61,.355,1)`.
- Kaydırma kaçırma (Lenis), sabitlenen bölüm ve maskeli yazı animasyonu yok. Bunlar v2'de alt uzantı kesilmesine ve yavaşlığa yol açıyordu.
- Hareketli olanlar: kart görselinde 1,035 yakınlaşma, çekmece açılışı, SSS ikonu ve çarkın kendi açılışı.
- `prefers-reduced-motion` açıksa yalnız saydamlık değişir.

## 7. Diller ve yapı
- **Diller:** işletmenin dili kökte (`/<slug>/`), ötekiler önekli (`/<slug>/en/`, `/ar/`, `/ru/`, `/tr/`). TR siteleri 4 dilde, DE/AT siteleri Almanca ile birlikte 5 dilde.
- **Her dilde 16 sayfa:** ana sayfa, Tedaviler, 10 tedavi, Öncesi/Sonrası, Klinik ve ekip, Yurt dışından gelenler, İletişim.
- **Her sayfada şunlar var:**
  - `hreflang` (diller ve x-default) ve kendi `canonical` adresi,
  - OG etiketleri,
  - demo bandı ve `noindex, nofollow`.
- **Arapça:** `dir="rtl"`, mantıksal CSS özellikleri, aynalanan ok ikonları, telefon ve saatler `dir="ltr"` içinde, Batı rakamları.
- **Yorumlar:** kliniğin kendi dilinde yazılmış oldukları için yalnız o dilin sayfasında gösterilir. Öteki dillerde puan özeti var (sayfada tek dil kuralı).
