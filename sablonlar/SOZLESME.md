# Değişken sözleşmesi — `isletmeler/<slug>.json` (sürüm 1)

Tek kaynak: n8n "website fabrikası v2" → Apify `compass/crawler-google-places` → `sablonlar/donustur.js` → bu dosya.
Şablon (`sablonlar/<tur>/`) yalnız bu alanları okur. **Eksik alan = o bölüm gizlenir.** Boş kutu, örnek metin, "lorem", uydurma sayı asla basılmaz.

| Alan | Tür | Kaynak (Apify) | Boşsa |
|---|---|---|---|
| `surum` | 1 | sabit | — |
| `yayinda` | bool | sabit `true`; işletme reddederse elle `false` | `false` → sayfa "yayından kaldırıldı" kabuğuyla ezilir (dosya silinmez) |
| `slug` | string | `title` → küçük harf, aksan yok, `-` | zorunlu |
| `tur` | `dis-klinigi` … (10 tür, `turler.json`) | `categoryName` + `categories` → `turler.json` deseni | eşleşmezse akış "desteklenmiyor" döner, dosya yazılmaz |
| `dil` | `tr`/`de`/`en` | `countryCode`: TR→tr; AT, DE, CH→de; öteki→en | — |
| `ad` | string | `title` (olduğu gibi) | zorunlu |
| `kategori` | string | `categoryName` (yalnız tür algılama için; sayfada gösterilmez, çünkü Apify dili `tr`) | — |
| `ulke`, `sehir`, `semt` | string | `countryCode`; TR'de `state` (il) / `city` (ilçe); öteki ülkede `city` / `neighborhood` | metinde o parça atlanır |
| `adres.satir1`, `adres.satir2` | string | `street`; `postalCode` + `city`(/`state`) | adres satırı gizlenir |
| `koordinat` | `{lat,lng}` | `location` | harita görseli gizlenir, yalnız bağlantı kalır |
| `telefon.goruntu`, `telefon.e164` | string | `phone`, `phoneUnformatted` | ara düğmeleri gizlenir |
| `whatsapp` | rakamlar | yalnız `website` bir wa.me bağlantısıysa (tahmin YOK) | düğme yok |
| `web` | URL | `website` | bağlantı yok |
| `saatler[]` | `{gun:1..7, araliklar:[["09:00","18:30"]], tumGun?}` | `openingHours` (Apify dili `tr` → 24 saat biçimi) | gün adı ya da saat çözülemezse tablo **hiç** gösterilmez |
| `puan`, `yorumSayisi`, `puanDagilimi` | sayı | `totalScore`, `reviewsCount`, `reviewsDistribution` | puan bölümü gizlenir |
| `yorumlar[]` (≤6) | `{yazar:"Ayşe K.", puan, metin, tarih}` | `reviews`: ≥4 yıldız, **özgün dili sitenin diliyle aynı**, 60–700 karakter; sıra: yıldız, beğeni, ~260 karaktere yakınlık | <1 ise yorum bölümü gizlenir |
| `fotograflar[]` (≤12 aday) | `{url}` | `imageUrls` + `imageUrl`, boyut eki `=s2400` (en yüksek çözünürlük) | derleme en iyi 8'i seçer (genişlik ≥ 800 px, logo/düz görsel elenir); hiç yoksa görsel yuvaları tipografik zemine döner |
| `hizmetler[]` (≤6) | `{anahtar, kanit}` | kategori adı ya da en az 1 yorumda geçen tedavi (`HIZMET_DESEN`) | <2 ise tedavi sahnesi gizlenir |
| `haritaUrl` | URL | işletmenin **kendi** `url`'i (place_id'li) | — |
| `placeId`, `kaynak.girdi`, `kaynak.cekim` | string | `placeId`, Volkan'ın verdiği bağlantı, `scrapedAt` | — |

Hizmet anahtarları (metinleri şablonun dil dosyasında): `implant, kanal, ortodonti, estetik, beyazlatma, cocuk, cerrahi, periodonti, protez, profilaksi`.

## Kurallar
- İşletmeye özel her cümle yalnız bu alanlardan kurulur. Şablon sitenin yapmadığı bir şeyi söylemez: online randevu, fiyat, ödül, "X yıllık deneyim", ekip adı yok.
- Sayfa dili tek: yorumlar sitenin diliyle süzülür; sabit metinler `sablonlar/<tur>/metin.<dil>.json`.
- Demo güvenliği şablonda kalıcıdır: üst bant (o dilde), `noindex, nofollow`, form yok, `yayinda:false` ile çekme.
- Slug çakışması: `<slug>/` klasörü eski bir demoya aitse (içinde `galzura-v2` işareti yoksa) derleme durur; n8n slug'a `-v2` ekler.
