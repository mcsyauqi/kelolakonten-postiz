// Uji templat email: node scripts/cek-email-template.mjs [folder-pratinjau]
import assert from 'node:assert/strict';
import { writeFileSync, mkdirSync } from 'node:fs';
import {
  renderEmail,
  htmlToText,
  emailButton,
} from '../libraries/nestjs-libraries/src/emails/email.template.ts';

const APP = 'https://app.kelolakonten.com';
const now = new Date('2027-01-02T00:30:00Z'); // Sabtu 07.30 WIB
const r = (s, h) => renderEmail(s, h, APP, now);

const ringkasan = r(
  '[Kelola Konten] Notifikasi terbaru Anda',
  [
    'Your post has been published on Facebook for Kanboro at https://www.facebook.com/1/posts/2?a=1&b=2',
    'Your post has been published on Instagram-standalone for Tick for Time at https://www.instagram.com/p/abc/',
    'Your post has been published on Facebook at https://www.facebook.com/3/posts/4',
    "Your post was sent to Tiktok, but we couldn't confirm it was published. Please check your Digidang account before posting again to avoid duplicates.",
    'Teks lain <b>dari platform</b>',
  ].join('<br/>')
);
assert.match(ringkasan.html, /3 postingan sudah tayang, 2 perlu dicek/);
assert.match(ringkasan.html, />Kanboro<\/div>.*Tayang di Facebook/);
assert.match(ringkasan.html, />Tick for Time<\/div>.*Tayang di Instagram</);
assert.match(ringkasan.html, /href="https:\/\/www\.facebook\.com\/1\/posts\/2\?a=1&amp;b=2"/);
assert.doesNotMatch(ringkasan.html, /Your post/);

const gagal = r(
  'Error posting on instagram for <Toko> Saya',
  'An error occurred while posting on instagram: Media "x" <script>alert(1)</script>'
);
assert.equal(gagal.subject, 'Postingan <Toko> Saya gagal tayang di Instagram');
assert.doesNotMatch(gagal.html, /<script>|<Toko>/);

const sambung = r(
  "We couldn't post to youtube for Muraah",
  "We couldn't post to youtube for Muraah because you need to reconnect it. Please enable it and try again."
);
assert.equal(sambung.subject, 'Postingan Muraah belum tayang di YouTube');
assert.match(sambung.html, /perlu disambungkan ulang/);

const putus = r(
  'Could not refresh your linkedin-page channel token expired',
  `Could not refresh your linkedin-page channel token expired. Please go back to the system and connect it again ${APP}/launches`
);
assert.equal(putus.subject, 'Sambungkan ulang akun LinkedIn Anda');
assert.match(r('Streak Ended', "<p>Your streak has ended! You didn't post</p>").html, /24 jam terakhir/);

const undangan = r(
  'Syauqi mengundang Anda ke tim "A & B" di Kelola Konten',
  `Syauqi mengundang Anda.<br />${emailButton('Terima undangan', APP + '/?org=x')}<br />Tautan berlaku 2 hari.`
);
assert.match(undangan.html, /Terima undangan/);
assert.match(undangan.html, /A &amp; B/);

const teks = htmlToText(ringkasan.html);
assert.match(teks, /Kanboro\nTayang di Facebook\nLihat postingan \(https:\/\/www\.facebook\.com\/1\/posts\/2\?a=1&b=2\)/);
assert.doesNotMatch(teks, /Sen|</);

const out = process.argv[2];
if (out) {
  mkdirSync(out, { recursive: true });
  for (const [n, e] of Object.entries({ ringkasan, gagal, sambung, undangan }))
    writeFileSync(`${out}/${n}.html`, e.html);
  writeFileSync(`${out}/ringkasan.txt`, teks);
}
console.log('templat email lolos');
