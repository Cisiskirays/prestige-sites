# Atmosfer Görseli İstemleri (Nano Banana Pro)

Üretim Google Flow'da yapılır. Bu dosya yalnız istemleri verir; görsel burada üretilmez.
Palet: koyu mürekkep `#131614`, kâğıt `#EEECE7`, derin petrol `#0E3B35`, adaçayı `#8FB5AA`.
Hepsi `sablonlar/dis-klinigi/atmosfer/` klasörüne JPG olarak konur; sonra WebP/AVIF'e çevrilir.

## 1. atmosfer-1 — tedavi sahnesinin arka planı
- Amaç: Tedavi sahnesinde koyu zeminin arkasında %55 opaklıkla durur; üstüne kart ve başlık biner. Sakin, boş, karanlık bir mekân hissi vermeli.
- Oran: 16:9, tam genişlik. Boyut: 2560 x 1440 px.
- Dosya: `sablonlar/dis-klinigi/atmosfer/atmosfer-1.jpg` (`.sahne__atmosfer`, `data-yuva="atmosfer-1"`).

```
Photorealistic documentary photograph of a quiet, modern dental treatment room at dusk, a single dental chair under soft diffused daylight from a tall window on the left, shot on a full-frame camera with a 35mm lens, natural window light only, deep shadows, muted palette of deep ink #131614, deep teal #0E3B35 and sage #8FB5AA with small touches of paper #EEECE7, matte surfaces, linen and frosted glass details, no people, generous dark negative space across the center and the lower two thirds where text will sit, subtle film grain, calm and clinical but warm, documentary realism, no CGI feel, 16:9
Negative prompt: people, faces, hands, text, letters, logos, brand names, gold, brass, warm yellow glow, lens flare, neon, bloom, HDR look, oversaturated, stock photo look, 3D render, illustration, teeth close-up, smiling model, watermark
```

## 2. atmosfer-2 — kapanış / footer arka planı
- Amaç: Kapanıştaki büyük telefon numarasının arkasında koyu, durgun bir doku olur. Görsel sessiz kalmalı, numarayı bastırmamalı.
- Oran: 21:9. Boyut: 2560 x 1097 px.
- Dosya: `sablonlar/dis-klinigi/atmosfer/atmosfer-2.jpg` (kapanış bölümü; yuva sayfada henüz yok, eklenecek).

```
Photorealistic documentary photograph of a quiet clinic corridor with frosted glass panels and a pale linen-covered tray of sterilised steel instruments on a low shelf in the far background, shot on a full-frame camera with a 50mm lens, natural window light from the right, very shallow depth of field, muted palette of deep ink #131614, deep teal #0E3B35 and sage #8FB5AA, almost black overall tone with soft cool highlights, no people, wide empty dark area in the upper and center parts for large text, restrained and minimal, documentary realism, no CGI feel, 21:9
Negative prompt: people, faces, hands, text, letters, logos, brand names, gold, brass, warm lamp glow, lens flare, neon, light leaks, glossy plastic look, HDR, oversaturated, stock photo look, 3D render, illustration, cluttered scene, watermark
```

## 3. hero-yedek — işletmenin hiç fotoğrafı yoksa hero görseli
- Amaç: Google'da fotoğraf yoksa hero'nun yerini alır. Dürüst, sakin bir klinik detayı gösterir; sahte "bizim kliniğimiz" izlenimi vermemeli.
- Oran: iki sürüm, 16:9 (masaüstü) ve 9:16 (telefon). Boyut: 2560 x 1440 px ve 1440 x 2560 px.
- Dosya: `sablonlar/dis-klinigi/atmosfer/hero-yedek-16x9.jpg` ve `sablonlar/dis-klinigi/atmosfer/hero-yedek-9x16.jpg` (hero, `data-hero-gorsel`; alt kısım gradyanla kararır, başlık orada durur).

```
Photorealistic documentary photograph of a calm modern dental practice interior in soft morning daylight, a dental chair beside a large window with sheer white curtain, pale wooden floor, a folded linen towel and a small steel tray on a side table, shot on a full-frame camera with a 35mm lens, natural window light, muted palette of paper #EEECE7, sage #8FB5AA, deep teal #0E3B35 and deep ink #131614, no people, quiet and uncluttered, generous negative space in the lower third where a large headline will sit, documentary realism, no CGI feel, 16:9
Negative prompt: people, faces, hands, text, letters, logos, brand names, gold, brass, warm yellow tones, lens flare, neon, HDR, oversaturated, stock photo look, 3D render, illustration, smiling model, tooth icons, watermark
```

9:16 sürümü için aynı istemi kullan; yalnız sonundaki `16:9` yerine `9:16 vertical framing, chair and window centered in the upper two thirds, empty space in the lower third` yaz.

## Üretimden sonra kontrol
- Stok görünüm: Gülen model, kusursuz "katalog" ışığı, yapay dekor var mı? Varsa at.
- Yapay parlaklık: Cilalı plastik yüzey, abartılı ışık, HDR hâli, parlama ya da sıcak sarı ışık var mı? Varsa at.
- El/parmak bozulması ve yüz: Kadrajda insan, el ya da bozuk alet/aksesuar kalmamalı; aletlerin biçimi doğru mu bak.
- Yazı ve logo: Duvarda, alette, ekranda okunur harf, marka ya da logo olmamalı; piksel piksel yakınlaştırıp bak.
- Renk uyumu: Görseli şablona koyup %55 opaklıkta dene; altın/sarı kayma yok, ton `#131614` ve `#0E3B35` ailesinde, metin üstünde okunur mu ölç (kontrast ÖLÇÜLECEK).
