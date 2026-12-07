// node sablonlar/donustur.test.js  — donustur'un kucuk oz-sinamasi (assert).
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { donustur, slugYap, saatCoz, yazarKisalt } = require('./donustur.js');
const turler = JSON.parse(fs.readFileSync(path.join(__dirname, 'turler.json'), 'utf8')).turler;
assert.equal(slugYap('Diş Hekimi Ali Can Özen'), 'dis-hekimi-ali-can-ozen');
assert.equal(slugYap('Zahnarztpraxis Dr. Müller & Söhne GmbH'), 'zahnarztpraxis-dr-muller-sohne-gmbh');
assert.equal(yazarKisalt('ayşe kaya yılmaz'), 'Ayşe Y.');
assert.equal(yazarKisalt('Mehmet'), 'Mehmet');
assert.deepEqual(saatCoz([{ day: 'Pazartesi', hours: '09:00 to 13:00, 14:00 to 18:30' }, { day: 'Pazar', hours: 'Kapalı' }]),
  [{ gun: 1, araliklar: [['09:00', '13:00'], ['14:00', '18:30']] }, { gun: 7, araliklar: [] }]);
assert.deepEqual(saatCoz([{ day: 'Pazartesi', hours: 'bilinmez' }]), []);
const ornek = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2], 'utf8')) : null;
if (ornek) {
  const r = donustur(ornek, { turler, girdiUrl: 'x' });
  assert.equal(r.durum, 'tamam');
  assert.equal(r.isletme.tur, 'dis-klinigi');
  assert.ok(r.isletme.yorumlar.every((y) => /^\p{L}+( \p{L}\.)?$/u.test(y.yazar)));
  console.log(JSON.stringify({ ...r.isletme, yorumlar: r.isletme.yorumlar.map((y) => y.yazar + ' ' + y.puan + ' ' + y.metin.slice(0, 50)) }, null, 1).slice(0, 2500));
}
assert.equal(donustur({ title: 'X', categoryName: 'Kuaför' }, { turler }).durum, 'desteklenmiyor');
assert.equal(donustur({ title: 'X', categoryName: 'Emlak ofisi' }, { turler }).durum, 'desteklenmiyor');
console.log('donustur: tamam');
