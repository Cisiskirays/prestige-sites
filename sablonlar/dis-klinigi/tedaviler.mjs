// Şablonda sabit 10 tedavi: anahtar (metin/<dil>.json), adres parçası, grup, şablon görseli.
// ba: assets/ba çifti (öncesi, sonrası); tek: tek görsel; ikisi de yoksa zarif yer tutucu (GORSEL-LISTESI.md).
export const TEDAVILER = [
  { k: 'implant', url: 'dental-implants', grup: 'restoratif', ba: ['İMPLANT_TEDAVİLERİ___BEFORE.jpg', 'İMPLANT_TEDAVİLERİ___AFTER.jpg'] },
  { k: 'zirkonyum', url: 'zirconia-crowns', grup: 'estetik', ba: ['ZİRKONYUM_VE_PORSELEN_KAPLAMA___BEFORE.jpg', 'ZİRKONYUM_VE_PORSELEN_KAPLAMA___AFTER.jpg'] },
  { k: 'lamina', url: 'veneers', grup: 'estetik', ba: ['LAMINA___BEFORE.jpg', 'LAMINA___AFTER.jpg'] }, // Flow'dan gelecek (GORSEL-LISTESI); yoksa yer tutucu
  { k: 'beyazlatma', url: 'teeth-whitening', grup: 'estetik', ba: ['ba-before-beyazlatma-kirpik.jpg', 'ba-after-beyazlatma-kirpik.jpg'] /* siyah çerçevesi kırpılmış kopya */ },
  { k: 'ortodonti', url: 'orthodontics', grup: 'ortodonti', ba: ['ORTODONTİ___BEFORE.jpg', 'ORTODONTİ___AFTER.jpg'], ba2: ['telsiz_ortodonti-before.jpg', 'telsiz_ortodonti-after.jpg'] },
  { k: 'kanal', url: 'root-canal', grup: 'restoratif', tek: 'kanal_tedavisi.jpg' },
  { k: 'dis-eti', url: 'gum-treatment', grup: 'estetik', ba: ['PEMBE_ESTETİK___BEFORE.jpg', 'PEMBE_ESTETİK___AFTER.jpg'] },
  { k: 'gulus-tasarimi', url: 'smile-design', grup: 'estetik', ba: ['GÜLÜŞ_TASARIMI___BEFORE.jpg', 'GÜLÜŞ_TASARIMI___AFTER.jpg'] },
  { k: 'cocuk', url: 'pediatric-dentistry', grup: 'cocuk', tek: 'pedodonti.jpg' },
  { k: 'dolgu', url: 'fillings', grup: 'restoratif', ba: ['DİŞ_ÇÜRÜKLERİ___BEFORE.jpg', 'DİŞ_ÇÜRÜKLERİ___AFTER.jpg'] },
];
export const GRUPLAR = ['estetik', 'restoratif', 'ortodonti', 'cocuk'];
// İlgili tedaviler (tedavi sayfasının sonunda 3 bağlantı)
export const ILGILI = {
  implant: ['zirkonyum', 'dis-eti', 'gulus-tasarimi'],
  zirkonyum: ['lamina', 'gulus-tasarimi', 'implant'],
  lamina: ['zirkonyum', 'gulus-tasarimi', 'beyazlatma'],
  beyazlatma: ['lamina', 'gulus-tasarimi', 'dolgu'],
  ortodonti: ['gulus-tasarimi', 'lamina', 'cocuk'],
  kanal: ['dolgu', 'zirkonyum', 'implant'],
  'dis-eti': ['gulus-tasarimi', 'implant', 'beyazlatma'],
  'gulus-tasarimi': ['lamina', 'zirkonyum', 'beyazlatma'],
  cocuk: ['dolgu', 'ortodonti', 'kanal'],
  dolgu: ['kanal', 'zirkonyum', 'cocuk'],
};
// Sitenin dilleri: işletmenin dili önce, sonra sağlık turizmi dilleri (Volkan 08.12.2026: TR, EN, AR, RU)
export const diller = (dil) => [dil, ...['en', 'ar', 'ru', 'tr'].filter((d) => d !== dil)];
