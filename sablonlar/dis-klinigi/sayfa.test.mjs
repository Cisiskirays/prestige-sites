// Diş şablonu v3 öz-denetimi: node --test sablonlar/dis-klinigi/sayfa.test.mjs
// Tarayıcı ölçümleri (taşma, alt uzantı kırpılması, eksik glif) galzura-social kuyruk/calisma/0039/betik/olc.mjs'te.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { sayfalar } from './sayfa.mjs';

const oku = (s) => JSON.parse(fs.readFileSync(new URL(`../../isletmeler/${s}.json`, import.meta.url), 'utf8'));
const v = { fotolar: [], css: '', js: '/_v2/x.js', sablon: {} };

test('TR klinik: 4 dil × 16 sayfa, n8n canlı testinin aradığı işaretler kökte', () => {
  const i = oku('dis-hekimi-dr-gozde-yalcin-cetin-protetik-dis-tedavisi');
  const s = sayfalar(i, v);
  assert.equal(s.length, 64);
  assert.equal(new Set(s.map((x) => x.yol)).size, 64);
  const kok = s.find((x) => x.yol === '').html;
  for (const p of ['galzura-v2', i.placeId, 'data-demo-bant', 'width=device-width']) assert.ok(kok.includes(p), p);
  assert.match(kok, /<meta[^>]*name=["']robots["'][^>]*content=["']noindex, nofollow["']/);
  for (const x of s) {
    assert.equal((x.html.match(/<h1[ >]/g) || []).length, 1, x.yol);
    assert.equal((x.html.match(/hreflang="/g) || []).length >= 5, true, x.yol);
    assert.ok(x.html.includes('data-demo-bant') && x.html.includes('noindex, nofollow'), x.yol);
  }
  assert.ok(s.find((x) => x.yol === 'ar/').html.includes('dir="rtl"'));
  assert.equal(s.filter((x) => /treatments\/[a-z-]+\/$/.test(x.yol)).every((x) => x.html.includes('"FAQPage"')), true);
});

test('WhatsApp numarası yoksa sayfa WhatsApp vaat etmez; çarkta WhatsApp yok', () => {
  const i = { ...oku('dis-hekimi-dr-gozde-yalcin-cetin-protetik-dis-tedavisi'), whatsapp: null };
  for (const x of sayfalar(i, v)) assert.ok(!/WhatsApp/.test(x.html.replace(/<script type="application\/json"[\s\S]*?<\/script>/, '')), x.yol);
  const w = sayfalar({ ...i, whatsapp: '905000000000' }, v).find((x) => x.yol === '');
  assert.ok(w.html.includes('https://wa.me/905000000000'));
});

test('DE klinik: Almanca kökte, 5 dil; temsilî notu her öncesi/sonrası görselinde', () => {
  const i = oku('f80-die-zahn-und-gesichtsspezialisten');
  const sab = { 'implant-once': { yol: '/a', genislikler: [480], w: 480, h: 320 }, 'implant-sonra': { yol: '/b', genislikler: [480], w: 480, h: 320 } };
  const s = sayfalar(i, { ...v, sablon: sab });
  assert.equal(s.length, 80);
  const imp = s.find((x) => x.yol === 'treatments/dental-implants/').html;
  assert.ok(imp.includes('lang="de"'));
  assert.equal((imp.match(/class="ba"/g) || []).length, (imp.match(/class="temsili"/g) || []).length);
});
