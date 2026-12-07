# Diş kliniği şablonu — araştırma (0030)

Tarih: 07.12.2026

## Yöntem ve sınırlar

- Awwwards ve CSS Design Awards ödül sayfaları açıldı. Puan, renk, etiket ve tarih bilgileri bu sayfalardan alındı.
- Canlı sitelerin HTML'i ve CSS'i indirilip tarandı. Yazı tipleri `font-family` / `@font-face` kayıtlarından, kütüphaneler (GSAP, Lenis, Barba, three.js, Framer, Nuxt) kaynak koddaki adlardan çıkarıldı.
- Hareketler, geçişler ve kaydırma kurgusu **tarayıcıda izlenmedi**. Bunlarla ilgili cümleler ödül sayfasındaki etiketlere ve kaynak koda dayanıyor ve **DOĞRULANMADI** diye işaretlendi. Ekran görüntüsü alınmadı.
- Ölçüt notu: Awwwards puanı Design %40 + Usability %30 + Creativity %20 + Content %10 ağırlığıyla hesaplanıyor (ödül sayfalarında yazıyor). **Aralık 2026'nın SOTD kazananları jüriden 7,30–7,61 aldı. 2026'da SOTD kazanan tek diş kliniği 7,41 aldı.** Jüri ortalamasında 9 ve üstü, bu dönemin kazananlarında hiç görülmedi. "≥9" hedefi iç kalite çıtası olarak düşünülmeli; Awwwards jüri ortalaması olarak gerçekçi değil.

---

## 1. Güncel Awwwards "Site of the Day" kazananları

Kaynak liste: https://www.awwwards.com/websites/sites_of_the_day/ (açıldı; 07.12.2026'ya kadar 31 kayıt görüldü)

### 1.1 PDA Architecture — SOTD 05.12.2026

- Awwwards: https://www.awwwards.com/sites/pda-architecture · Site: https://pda.archi/en
- Yapan: Thomas Monavon, Greg Lallé, StudioPaack. Puan 7,30 (Design 7,39 · Usability 7,11 · Creativity 7,30 · Content 7,50). Dev 7,79.
- Renk (Awwwards): `#161616` + `#ECEAE5`, yalnızca iki renk.
- Yazı tipi (CSS): **Sequel Sans** (Medium Disp / SemiBold Disp). Ticari bir yazı tipi.
- Teknik (kaynak): Nuxt, Lenis, Sanity. Sayfada `prefers-reduced-motion` kuralı var.
- Neden iyi:
  - **Renk:** Sıcak kırık beyaz ve neredeyse siyah. İkinci bir vurgu rengi yok, görselin rengi tek renk kaynağı.
  - **Kopya:** Hero'da üç kısa ilke cümlesi yer alıyor ("Refurbish rather than demolish." gibi). Bölüm başlıkları uzun, açıklayıcı tek cümleler ("Refurbishment, transformation, vertical extension, change of use: our projects.").
  - **Bilgi:** Proje kartlarında ad + şehir + tür meta satırı var, numara ve yıl yok. Haberlerde tarih + okuma süresi + kategori gösteriliyor. Yorum kaydırıcısında "01 02 03" sayacı ve Prev/Next denetimi var.
  - **Güven:** Kapanışta adres, telefon, harita ve **"Monday to Friday 9 am – 6 pm"** çalışma saatleri birlikte duruyor. Bir klinik sitesinin ihtiyacıyla bire bir örtüşüyor.
  - **Erişilebilirlik:** "Skip to content" bağlantısı ve FR/EN dil seçimi var.
  - Hareket ve geçiş ayrıntısı: DOĞRULANMADI.
- Bize taşınacak desen:
  1. **İki renk + fotoğraf.** Paleti iki nötr renge indir, rengi işletmenin kendi fotoğrafları taşısın.
  2. **Kapanış bloğu.** "Bir sorunuz mu var? Konuşalım." cümlesi, ardından adres + telefon + saat + harita tek blokta toplanır.

### 1.2 Casa Momo — SOTD 02.12.2026

- Awwwards: https://www.awwwards.com/sites/casa-momo · Site: https://www.casamomo.at/
- Yapan: Lucas Roßmann. Puan 7,61 (Design 7,77 · Usability 7,55 · Creativity 7,38 · Content 7,69). Business & Services Honors adayı.
- Renk: `#0E1201` (yeşile çalan siyah) + `#FFF0CA` (krem).
- Yazı tipi (HTML): **Lay Grotesk** ana yazı tipi, Inter yedek.
- Teknik: Framer, Lenis. Sayfada `prefers-reduced-motion` var. Awwwards etiketleri: Minimal, Parallax, Typography, Animation.
- Neden iyi (bize en yakın örnek: küçük işletme, yerel hizmet, rezervasyon):
  - **Fotoğraf altyazıları:** Görsellerin altında katalog gibi künyeler var ("Boutique N°3 / Living Room"). Sıradan iç mekân fotoğrafı bu künyeyle sergi nesnesine dönüşüyor.
  - **Ölçülebilir bilgi:** Daire kartlarında yalnız ölçülebilir bilgi var: ad, m², kişi sayısı, "Free Parking".
  - **İnsan sesi:** İşletme sahibi kendini birinci tekil şahısla tanıtıyor ("Hi, I'm Moritz"). Ardından "I believe…" diye başlayan tek cümlelik bir manifesto ve numaralı üç ilke (1. Design 2. Warmth 3. Vintage) geliyor.
  - **Toplu puan:** Yorumların özeti tek satır: "1,221 Verified reviews · 9.8 / 10 Booking.com · 4.91 Airbnb.com". Altında tek tek 5,00/5 yorumlar var.
  - **CTA:** İki tane, ikisi de aynı yere gidiyor ("Book Your Stay", "Book Now" → `/book`).
  - Parallax ve tipografi animasyonu: DOĞRULANMADI.
- Bize taşınacak desen:
  1. **Toplu güven satırı:** "4,9 · 312 Google yorumu". Tek tek yorumlardan önce, büyük rakamla, kaynağı yazılarak verilir. Google verisi bunu doğrudan sağlıyor.
  2. **Künye altyazısı:** Her Google fotoğrafına numaralı künye ("N°02 — Bekleme salonu"). Telefonla çekilmiş fotoğraf bu çerçeveyle "seçilmiş" görünür.

### 1.3 Polpharma Biologics — SOTD 25.11.2026

- Awwwards: https://www.awwwards.com/sites/polpharma-biologics · Site: https://www.polpharmabiologics.com/
- Yapan: widelab.co. Puan 7,36 (Design 7,31 · Usability 7,33 · Creativity 7,56 · Content 7,27).
- Renk: `#005453` (derin petrol yeşili) + `#C6ECEB` (açık su yeşili).
- Yazı tipi (CSS): **Season Sans** + **Concrette**. İkisi de ticari.
- Teknik: Webflow, GSAP, SplitText, ScrollTrigger, Barba.js, Lenis. Bu bizim yığınımıza en yakın örnek.
- Neden iyi (sağlık ve bilim alanında ciddi ton):
  - **Kavram:** Ödül sayfasındaki tasarım fikri: "controlled variation, never off-system". Kuralların bir kez konduğu ve sapılmadığı bir sistem.
  - **Kopya:** Hero tek iddia cümlesi ("Biosimilarity isn't discovered. It's engineered.") ve kısa bir alt satırdan oluşuyor.
  - **Rakamlar:** Hemen ardından bir rakam şeridi geliyor (2 onaylı ürün · 12+ yıl · FDA/EMA standartları · konum).
  - **Süreç:** Dört numaralı aşama halinde anlatılıyor, alt maddeleri 1.1–1.5 biçiminde.
  - **Veri:** Bir tablo ile sunuluyor (Program / Referans / Alan / Durum / Ortak).
  - **Ekip:** Kartlarda ad + unvan + LinkedIn var.
  - Awwwards etiketleri: Parallax, Scrolling, Storytelling. Kaynakta SplitText kullanımı yoğun. Gözle izlenmedi: DOĞRULANMADI.
- Bize taşınacak desen:
  1. **Hero altı veri şeridi:** Google puanı · yorum sayısı · bugünkü saat · ilçe. Sayı animasyonu yok, düz tipografi.
  2. **İlk ziyaret süreci:** "01 Muayene → 02 Planlama → 03 Tedavi → 04 Kontrol" diye numaralı ve sakin bir dikey liste.

### 1.4 Huxley Saga (Studio Freight) — SOTD 26.11.2026

- Awwwards: https://www.awwwards.com/sites/huxley-saga · Site: https://www.huxleysaga.com/ (yalnızca HTML indirildi, sayfa içeriği okunmadı)
- Yapan: Studio Freight, ton referanslarımızdan biri. Puan 7,35 (Design 7,27 · Usability 7,29 · Creativity 7,54 · Content 7,52). Dev 7,38, WPO 8,20.
- Renk: `#000000` + `#FFFFFF`.
- Yazı tipi (CSS): **NB Architekt** (Light / Regular). Ticari.
- Teknik: Nuxt, three.js, Lenis. Awwwards etiketleri: WebGL, GSAP, Typography.
- Neden iyi:
  - **Renk:** Siyah-beyaz ve tek aileden ince ağırlıklı bir yazı tipi.
  - **Öne çıkan öğeler** (ödül sayfası "Elements" listesi): Home Title Sequence, Testimonial Transition, Story Timeline, Footer Reveal. Görülen o ki her bölümün tek bir imza hareketi var.
  - **Performans:** WPO puanı (8,20) bu listedeki en yüksek puanlardan biri. Ağır görsellere rağmen hıza önem verilmiş.
  - Hareketlerin kendisi: DOĞRULANMADI.
- Bize taşınacak desen:
  1. **Her bölüme bir imza hareketi.** Fazlası yok.
  2. **"Footer reveal":** Kapanış/iletişim bloğu sayfanın altından kayarak açılır. Son ekranda adres ve saat kalıcı olarak görünür.
- Not: WebGL ve sinematik video bizim yasak listemize ve fotoğraf kalitemize uymuyor. Buradan yalnızca disiplini alıyoruz.

### 1.5 Prägen Hätlen — SOTD 27.11.2026

- Awwwards: https://www.awwwards.com/sites/pragen-hatlen · Site: https://www.pragenhatlen.com/
- Yapan: cher ami. Puan 7,30 (Design 7,38 · Usability 7,06 · Creativity 7,38 · Content 7,59). Dev WPO 6,40, bu listedeki en düşük değer.
- Renk: `#0C1114`.
- Yazı tipi (CSS): **Manrope** (OFL) + **Red Hat Mono** (OFL). İkisi de ücretsiz.
- Teknik: GSAP, Lenis, three.js, Cinema 4D.
- Neden iyi:
  - **Etiketler:** Menü ve etiketler köşeli parantezli mono yazıyla yazılmış: "[01] Collection", "[02] About", "[+] Menu", "[scroll]". Bu teknik ve mühendislik tonu az ögeyle kuruluyor.
  - **Ürün bilgisi:** Numaralı ve açılır bir özellik listesi var: 01 Refined Finishing … 06 Pull-Twist Bracelet, "Specs [-]". Rakamlar net (40 mm, 9,85 mm, 56 saat rezerv).
  - **SSS:** Dokuz kategoriye ayrılmış.
  - 360 derece görüntüleme, sürükleme ve gece modu var. Gözle izlenmedi: DOĞRULANMADI.
- Bize taşınacak desen:
  1. **Mono etiket sistemi:** "[01] Tedaviler", "[02] Ekip", "[Pzt–Cum 09.00–19.00]". Ücretsiz bir mono yazı tipiyle kurulur.
  2. **Açılır tedavi listesi:** Numaralı satırlar halinde, "[+]" ile açılır. Kart ızgarası ve ikon kullanılmaz.

---

## 2. Öne çıkan diş kliniği ve premium klinik siteleri

Arama sayfası: https://www.awwwards.com/inspiration_search/dental/ (açıldı)

**Elenenler:**
- **Nova Dental** (Awwwards Honorable Mention, 22.10.2026, https://www.awwwards.com/sites/nova-dental): Canlı adres `nova-dental-dev.webflow.io`. Telefon "+1 (555) 123-4567", adres "123 Smile Avenue", üç kart "Empty". Gerçek bir klinik değil, **konsept**.
- **Halo Dental** (SOTD 10.09.2024) ve **Art of Swissdent** (SOTD 25.03.2021): Klinik değil, ürün markası.
- **South Cliff Dental Group** (HM 16.06.2026, https://www.awwwards.com/sites/south-cliff-dental-group): Tam 3D/WebGL bir deneyim, yasak listemize aykırı bir yön. Canlı sitesi açılmadı.

### 2.1 Aventura Dental Arts (Miami) — Awwwards SOTD 19.03.2026

- Awwwards: https://www.awwwards.com/sites/aventura-dental-arts · Site: https://aventuradentalarts.com/
- Yapan: The First The Last. Puan 7,41 (Design 7,48 · Usability 7,32 · Creativity 7,35 · Content 7,47). Dev 8,11 (WPO 8,60).
- Renk: `#EAE8E8` + `#14151D`.
- Yazı tipi (CSS): **Inter Tight** + **Instrument Serif** (ikisi de OFL).
- Teknik: Nuxt, Lenis, three.js izi. Awwwards etiketleri: Big Background Images, Interaction Design.
- Neden iyi:
  - **Renk:** Kırık beyaz ve lacivert-siyah. Medikal mavi ya da turkuaz yok.
  - **Konumlandırma:** "Premium Esthetic_Dentistry_" logo satırı alt çizgi süsüyle yazılmış. Hero kısa: "Designing smiles that are as healthy as they are beautiful".
  - **Hareketli bölümler:** Teknoloji ve ekip bölümleri "01 / 06" sayaçlı kaydırıcılar.
  - Hareket ayrıntısı: DOĞRULANMADI.
- Bilgi mimarisi (bölüm sırası):
  1. Hero (3 şube telefonu + "Patient form" + "Book A Call")
  2. "Our goal is" (4 görsel + "About Us")
  3. "Our Solutions" (4 görselli kart)
  4. 17 maddelik tedavi listesi
  5. 4 tedavi kategorisi
  6. "Modern Dentistry" (Faster, Smarter, Pain-Free…)
  7. Teknoloji kaydırıcısı (iTero, laser, 3D CT…)
  8. Ekip kaydırıcısı (3 hekim, unvan, deneyim)
  9. Testimonials (4)
  10. Randevu formu (şube seç + ad + telefon + mesaj)
  11. Footer (3 şube: adres, telefon, saat)
- Güven unsurları:
  - Hekim adları ve unvanları var ("Prosthodontist with 20+ years").
  - Dört hasta yorumu var.
  - Üç şubenin her birinin saatleri ve adresi footer'da.
  - Toplu yıldız puanı ve yorum sayısı yok. Ödül ve sertifika yok.
  - "Our goal is" altındaki "20" rakamının etiketi yok (kopya hatası).
- Çağrı düğmeleri:
  - Header'da üç ayrı telefon numarası, "Patient form" ve "Book A Call" var. Toplam beş eylem, kalabalık.
  - Asıl dönüşüm, sayfa sonundaki şube seçmeli kısa form.
- Bize ders: Paletin sadeliği ve Dev puanı iyi. Header'daki eylem kalabalığını ve etiketsiz rakamı tekrar etmeyelim.

### 2.2 LAVA dental (Riga) — Awwwards HM 19.01.2026 + CSSDA Website of the Day 13.01.2026

- Awwwards: https://www.awwwards.com/sites/lava-dental · CSSDA: https://www.cssdesignawards.com/sites/lava-dental/48695/ · Site: https://lavadental.lv/en
- Yapan: DigiComm (+ Reinhards).
- Puan: CSSDA jüri puanı 7,96 (UI 7,92 · UX 7,91 · Innovation 8,03). Awwwards topluluk oylarının ortalaması ~7,58 (sayfada resmî ortalama yok).
- Renk: `#031C14` (yeşile çalan siyah) + `#AABEAF` (adaçayı yeşili).
- Yazı tipi (CSS): **PP Neue Montreal**, ticari. CSS'te Jost ve Josefin Sans da geçiyor.
- Teknik: Nuxt. Tek sayfa, LV/EN/RU dil seçeneği.
- Neden iyi:
  - **Ödül tanımı:** "reframing dentistry as a studio experience… restraint, structured motion, and precise UX… build trust through clarity rather than marketing". Bu tanım bizim hedefimizle bire bir örtüşüyor.
  - **Renk:** Diş hekimliğinde alışılmış mavi-beyaz yerine koyu orman yeşili ve adaçayı kullanılmış.
  - Hareket ayrıntısı: DOĞRULANMADI.
- Bilgi mimarisi (bölüm sırası):
  1. Hero ("Dentistry that will make you smile" + "Make an appointment")
  2. Görsel karuseli + "We change the experience…"
  3. Süreç ve manifesto fotoğrafları
  4. "Your smile starts here" (hakkımızda)
  5. 6 özellik başlığı ("Complete privacy", "Movie experience in a dentist's chair"…)
  6. Ara CTA
  7. Önce/sonra portfolyosu (tedaviye göre filtreli)
  8. 01–10 numaralı hizmet listesi
  9. Ekip (Dental / Administrative sekmeleri, 9 kişi, unvanlarıyla)
  10. Fiyat listesi (öne çıkan paket "The Perfect Smile" 280 €)
  11. SSS (4 grup)
  12. "We are right here." (konum, otopark, basamaksız giriş)
  13. Footer (telefon, e-posta, saatler, şirket ve banka bilgileri)
- Güven unsurları:
  - Önce/sonra fotoğrafları ve şeffaf fiyat var.
  - Ekibin tamamı unvanlarıyla gösteriliyor.
  - Cihaz ve marka adları geçiyor (3Shape, iTero Lumina, Straumann, EMS AIRFLOW).
  - Ödenen otopark ve erişilebilirlik notu var. Saatler: Pzt 9–20, Sal–Cum 10–20.
  - Toplu puan ve yorum yok.
- Çağrı düğmeleri:
  - Tek eylem var: "Make an appointment". Sayfada 2–3 kez tekrarlanıyor ve harici rezervasyon sistemine (`booking.lavadental.lv`) gidiyor. Telefon yalnızca footer'da.
- Bize ders: Tek CTA, numaralı hizmet listesi ve "We are right here." konum bölümü doğrudan taşınabilir. Otopark ve erişilebilirlik bilgisi Google verisinden dolabilir.

### 2.3 Clinic Beethovenstrasse — Dr. med. Colette Camenisch (Zürich) — CSSDA Website of the Day 05.09.2024

- CSSDA: https://www.cssdesignawards.com/sites/clinic-beethovenstrasse/46193/ · Site: https://www.colette-camenisch.com/en
- Diş kliniği değil, **estetik cerrahi kliniği**. İsviçre'deki premium klinik örneği olarak seçildi.
- Yapan: ESE Agency (İsviçre). Jüri puanı 8,14 (UI 8,19 · UX 8,34 · Innovation 7,89). Bu üç klinik arasında en yüksek ödül puanı.
- Renk: ÖLÇÜLMEDİ (ödül sayfasında yok).
- Yazı tipi (CSS): **Reckless** (serif) + **Suisse Intl** (grotesk). İkisi de ticari.
- Teknik: Webflow.
- Neden iyi:
  - **Tipografi:** Başlıklarda serif ve grotesk aynı satırda karışıyor; italik/vurgulu kısım öne alınmış ("_Willkommen_ in der Clinic Beethovenstrasse", "_Dr. med. Colette_ Carmen Camenisch"). Bu, editoryal ve kişisel bir ton yaratıyor.
  - **Kişi odaklı:** Site hekim etrafında kurulmuş.
- Bilgi mimarisi (bölüm sırası):
  1. Hoş geldiniz (hekim adıyla)
  2. Hizmet kategorileri (görsel kutular)
  3. Hasta geri bildirimi bağlantısı
  4. Hekim profili
  5. Podcast
  6. Basında çıkanlar
  7. Klinik turu ("Discover clinic")
  8. 4 hasta yorumu
  9. Adres + harita + telefon
  10. Tüm hizmetler (11 kart)
  11. Kuruluş ve ortak logoları
  12. "Make an appointment now"
  13. Footer (DE/EN)
- Güven unsurları:
  - Hekimin unvanları tam yazılmış (FMH cerrahi uzmanı, EBOPRAS…).
  - Meslek kuruluşlarının logoları ve basın röportajları var.
  - Sanal klinik turu ve fiyat listesi sayfası var.
  - Çalışma saatleri ana sayfada yok. Toplu puan yok.
- Çağrı düğmeleri:
  - Ayrı bir `/appointment` sayfası var ("Make an appointment"). Telefon `tel:` bağlantısıyla verilmiş.
  - "Show route" düğmesi Google Maps'e gidiyor.
- Bize ders: Başlıkta serif ve grotesk karışımı ile vurgulu ad iyi bir fikir. Hekim fotoğrafı ve unvanı varsa öne çıkarılmalı.

**Üç kliniğin ortak boşluğu:** Hiçbiri toplu yıldız puanı ve yorum sayısı göstermiyor. Casa Momo bunu gösteriyor ve bu bizim kesin avantajımız: Google verisi (puan, yorum sayısı, saatler, erişilebilirlik özellikleri) kendiliğinden geliyor.

---

## 3. Bizim şablon için 10 maddelik tasarım yönergesi

1. **Palet (altın yok):** İki nötr + bir derin vurgu.
   - Zemin `#EEECE7` (kırık beyaz kireç).
   - Metin `#131614` (yeşile çalan mürekkep).
   - Vurgu `#0E3B35` (derin petrol/orman yeşili, yalnızca CTA ve küçük işaretlerde).
   - Yardımcı yüzey `#D5DED8` (soluk adaçayı).
   - Dayanak: PDA `#ECEAE5`/`#161616`, LAVA `#031C14`/`#AABEAF`, Polpharma `#005453`/`#C6ECEB`.
   - Medikal mavi, turkuaz gradyan ve pirinç tonu yok.
   - Kontrast oranı ÖLÇÜLMEDİ, kodlamada ölçülecek.

2. **Yazı tipleri (hepsi OFL; lisans dosyaları google/fonts deposunda `ofl/` altında doğrulandı; Google Fonts meta verisinde `latin-ext` var, yani ğ ş ı İ ve ß ü ö ä kapsanıyor; glifler tek tek ÖLÇÜLMEDİ):**
   - **Host Grotesk:** Ana yazı tipi. Element Type, Doğukan Karapınar ve İbrahim Kaçtıoğlu tasarımı; Türk tasarımcılar Türkçe karakterlere özen gösterir.
   - **Newsreader:** Yalnızca büyük alıntılar ve vurgulu sözcükler için. opsz ekseni var.
   - **Geist Mono** (ya da IBM Plex Mono): Etiketler, saatler ve numaralar için.
   - Bilerek kaçınılan: Inter Tight + Instrument Serif ikilisi. Aventura'da da var ve çok yaygın; jenerik görünür (bu bir yargı, ölçüm değil).

3. **Bölüm sırası:**
   1. Hero: Klinik adı + ilçe + tek cümle; altında veri şeridi (puan · yorum sayısı · "Bugün 09.00–19.00 açık") ve tek CTA.
   2. Tek cümlelik manifesto.
   3. Mekân: Google fotoğrafları, künyeli.
   4. Tedaviler: Numaralı, açılır liste.
   5. Ekip/hekim: Veri varsa.
   6. Yorumlar: Önce toplu puan, sonra seçilmiş Google yorumları.
   7. İlk ziyaret: 3–4 numaralı adım.
   8. SSS: Otopark, erişilebilirlik ve ödeme bilgileri Google özelliklerinden dolar.
   9. "Buradayız": Adres + saat çizelgesi + yol tarifi.
   10. Kapanış CTA + footer.
   - Veri yoksa ilgili bölüm sessizce düşer.

4. **Tek CTA:** "Randevu al" (`tel:` ya da WhatsApp; Google'da hangisi varsa).
   - Header'da sabit, mobilde alt çubukta.
   - Sayfada en çok 3 kez tekrarlanır (LAVA modeli).
   - Aventura'nın header'ındaki beş ayrı eylem tekrar edilmez.

5. **"Wow" anı: Yorumun okunması.** Hero'dan sonra ekran pinlenir. Seçilmiş tek bir gerçek Google yorumu Newsreader ile ekranı dolduran büyüklükte yazılır. Kaydırdıkça sözcükler %15'ten %100 opaklığa sırayla netleşir (SplitText words + ScrollTrigger scrub). Sonra metin küçülüp yerine oturur ve altında "4,9 / 5 · 312 Google yorumu" belirir.
   - Neden bu: Gerçek veriyi sahneye koyuyor ve stok görsel gerektirmiyor. Fotoğraf kalitesinden bağımsız çalışıyor.
   - `prefers-reduced-motion` açıksa durağan gösterilir.
   - İkinci seçenek: Dış cephe fotoğrafının küçük bir pencereden tam ekrana `clip-path` ile açılması.

6. **Hareket kuralları:**
   - Süre 0,6–1,2 sn. Easing `power3.out` / `expo.out`, bounce ve elastic yok.
   - Yalnızca transform, opacity ve clip-path animasyonu.
   - Her bölüm tek bir imza hareketi taşır (Huxley disiplini).
   - Lenis yumuşatması ölçülü olmalı.
   - Sayaç animasyonu ("0'dan 20'ye sayan yıl") yok, rakamlar düz tipografiyle yazılır.

7. **Fotoğraf işleme (değişken kaliteye karşı):**
   - Sabit oranlar (4:5 dikey, 3:2 yatay) ve `object-position` ile kontrollü kırpma.
   - Tüm fotoğraflara aynı hafif ton eşitleme (ölçülü doygunluk düşürme).
   - Asıl çözünürlüğünden büyük gösterilmez. Düşük çözünürlüklü fotoğraf küçük çerçeveye gider.
   - Her fotoğrafa Casa Momo tarzı künye: "N°03 — Muayene odası".
   - Yapay zekâyla büyütme, filtre ve süs yok.

8. **Izgara ve tipografik sistem:**
   - 12 sütun, geniş kenar boşluğu, bol boş alan.
   - Bölüm başlıkları uzun ve açıklayıcı tek cümleler (PDA).
   - Mono köşeli etiketler: "[01] Tedaviler", "[+]" (Prägen).
   - İkonlu kart ızgarası kullanılmaz. Liste ve tablo kartın yerini alır.

9. **Güven katmanı (Google verisinden):**
   - Toplu puan ve yorum sayısı, kaynağı yazılarak verilir; Google profiline bağlantı.
   - Yorumlarda ad kısaltması + tarih + puan.
   - Haftalık saat çizelgesi, bugünün satırı vurgulu.
   - Erişilebilirlik ve otopark bilgisi.
   - Hekim unvanları (varsa).
   - Uydurma rakam, rozet ya da "20+ yıl" gibi doğrulanamayan iddia yazılmaz.

10. **Kaçınılacak klişeler:**
    - Gülen stok model, diş ikonu, 3D diş modeli (South Cliff'teki gibi WebGL/3D).
    - Mavi-beyaz "medikal" palet, glassmorphism, otomatik dönen karusel.
    - Jenerik slogan ("Your Smile, Our Commitment to Excellence", Nova Dental'deki gibi).
    - Yıldız ikonu kalabalığı, emoji, imleci izleyen görsel, neon, aurora, partikül.
    - Altın/pirinç ve "lüks" serif + siyah zemin kombinasyonu.
