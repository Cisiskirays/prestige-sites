# Lighthouse — diş kliniği şablonu (0030 r2, 07.12.2026)

Lighthouse 13.7.0, yerel gzip'li statik sunucu (`kuyruk/calisma/0030r2/sun.mjs`), varsayılan simüle yavaş 4G (mobil) ve `--preset=desktop`.
Sayfalar n8n'in gerçek Apify verisinden (kuru çalıştırma) `sablonlar/derle.mjs` ile derlendi. Canlı (Vercel) ölçüm push'tan sonra yapılacak.

| Site | Cihaz | Performans | Erişilebilirlik | En iyi uyg. | SEO* | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| Dentakay (TR) | mobil | 99 | 100 | 100 | 63 | 1,3 sn | 0 | 30 ms |
| Dentakay (TR) | masaüstü | 99 | 100 | 100 | 63 | 0,4 sn | 0 | 0 ms |
| F80 (DE) | mobil | 99 | 100 | 100 | 63 | 1,4 sn | 0,018 | 40 ms |
| F80 (DE) | masaüstü | 99 | 100 | 100 | 63 | 0,4 sn | 0 | 0 ms |
| Dr. Azzawi (AT) | mobil | 99 | 100 | 100 | 63 | 1,4 sn | 0,02 | 100 ms |
| Dr. Azzawi (AT) | masaüstü | 99 | 100 | 100 | 63 | 0,4 sn | 0 | 20 ms |

\* SEO'da düşen tek denetim `is-crawlable`: demo güvenliği için zorunlu `noindex, nofollow`. Bilinçli; öteki SEO denetimleri geçti.

- İlk JS: 55 KB gzip (sınır 300 KB). HTML ~12 KB gzip, CSS satır içi.
- Düzeltilenler (ilk ölçümde A 93 / BP 96): alıntıdaki sönük kelimelerin kontrastı (opaklık 0,16 → 0,5; büyük metin için ≈3,3:1), `dl` içindeki düğme grubu dışarı alındı, favicon 404'ü (satır içi SVG monogram).
- Kalan uyarılar: ana iş parçacığı ~3,3 sn (mobil, GSAP+SplitText); Dentakay'da görsel teslimde ~110 KB kazanç önerisi.
