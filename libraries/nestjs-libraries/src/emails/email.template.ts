// Bingkai semua email Kelola Konten, gaya "Kalender Sebulan" (marketing/DESIGN.md).
// Berkas ini tanpa impor supaya bisa diuji langsung: node scripts/cek-email-template.mjs
// Pemberitahuan dari alur posting ditulis dalam bahasa Inggris; di sini dikenali
// dan disusun ulang dalam bahasa Indonesia. Teks yang tidak dikenali tampil apa adanya.

const INK = '#172338';
const INK2 = '#454c5c';
const NAVY = '#14213b';
const LINE = '#d7deea';
const BLUE = '#1e5bd8';
const TITLE_FONT = "'Be Vietnam Pro','Segoe UI',Roboto,Arial,sans-serif";
const BODY_FONT = "Figtree,'Segoe UI',Roboto,Arial,sans-serif";
// Senin sampai Minggu, warna hari yang sama dengan kalender aplikasi
const DAYS = [
  ['Sen', '#fbe3a6'],
  ['Sel', '#ffd8bc'],
  ['Rab', '#ffcfdf'],
  ['Kam', '#bfe8da'],
  ['Jum', '#c9daff'],
  ['Sab', '#dcd0ff'],
  ['Min', '#bde7ef'],
];

const PLATFORMS: Record<string, string> = {
  x: 'X',
  linkedin: 'LinkedIn',
  'linkedin-page': 'LinkedIn',
  'instagram-standalone': 'Instagram',
  tiktok: 'TikTok',
  'tiktok-business': 'TikTok',
  youtube: 'YouTube',
  gmb: 'Google Business Profile',
  wordpress: 'WordPress',
  devto: 'Dev.to',
  vk: 'VK',
};

export const escapeHtml = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const platformName = (identifier: string) => {
  const id = identifier.trim().toLowerCase();
  return PLATFORMS[id] || id.charAt(0).toUpperCase() + id.slice(1);
};

export const emailButton = (label: string, url: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:16px 0 0;"><tr><td bgcolor="${BLUE}" style="background-color:${BLUE};border-radius:10px;"><a href="${escapeHtml(
    url
  )}" style="display:inline-block;padding:13px 22px;font-family:${BODY_FONT};font-size:16px;font-weight:600;line-height:20px;color:#ffffff;text-decoration:none;">${escapeHtml(
    label
  )}</a></td></tr></table>`;

type Item = {
  kind: 'ok' | 'warn' | 'fail';
  title: string;
  text: string;
  url?: string;
};

const parseItem = (raw: string, subject: string): Item | null => {
  const message = raw.trim();
  let m = message.match(
    /^Your post has been published on (.+?)(?: for ([\s\S]+))? at (\S*)$/
  );
  if (m) {
    return {
      kind: 'ok',
      title: m[2] || platformName(m[1]),
      text: m[2] ? `Tayang di ${platformName(m[1])}` : 'Sudah tayang',
      url: /^https?:\/\//.test(m[3]) ? m[3] : undefined,
    };
  }

  m = message.match(
    /^We couldn't post to (.+?) for ([\s\S]+) because (you need to reconnect it|it's disabled)\./
  );
  if (m) {
    const platform = platformName(m[1]);
    return {
      kind: 'fail',
      title: m[2],
      text: m[3].startsWith('you')
        ? `Postingan di ${platform} belum tayang karena akun ini perlu disambungkan ulang. Sambungkan lagi, lalu jadwalkan ulang postingannya.`
        : `Postingan di ${platform} belum tayang karena akun ini sedang dinonaktifkan. Aktifkan lagi, lalu jadwalkan ulang postingannya.`,
    };
  }

  m = message.match(
    /^Your post was sent to (.+?), but we couldn't confirm it was published\. Please check your ([\s\S]+) account before/
  );
  if (m) {
    return {
      kind: 'warn',
      title: m[2],
      text: `Postingan sudah dikirim ke ${platformName(
        m[1]
      )}, tetapi kami belum bisa memastikan sudah tayang. Cek akunnya dulu sebelum memposting ulang supaya tidak dobel.`,
    };
  }

  m = message.match(
    /^An error occurred while posting( comments)? on ([^\s:]+)(?:: ([\s\S]+))?$/
  );
  if (m) {
    const account = subject.match(
      /^Error posting(?: comments)? on \S+ for ([\s\S]+)$/
    );
    return {
      kind: 'fail',
      title: account ? account[1] : platformName(m[2]),
      text:
        `${m[1] ? 'Komentar' : 'Postingan'} di ${platformName(
          m[2]
        )} gagal tayang.` + (m[3] ? ` Keterangan: ${m[3].trim()}` : ''),
    };
  }

  m = message.match(
    /^Could not refresh your (\S+) channel ([\s\S]*?)\. Please go back to the system/
  );
  if (m) {
    return {
      kind: 'fail',
      title: `Akun ${platformName(m[1])} terputus`,
      text:
        'Sambungkan ulang akun ini supaya postingan terjadwal tetap tayang.' +
        (m[2].trim() ? ` Keterangan: ${m[2].trim()}` : ''),
    };
  }

  if (/You are about to lose your streak/.test(message)) {
    return {
      kind: 'warn',
      title: 'Dua jam lagi',
      text: 'Rangkaian posting harian Anda akan terputus. Jadwalkan satu postingan sekarang supaya tetap berlanjut.',
    };
  }

  if (/Your streak has ended/.test(message)) {
    return {
      kind: 'warn',
      title: 'Belum ada postingan dalam 24 jam terakhir',
      text: 'Jadwalkan satu postingan untuk memulai rangkaian baru.',
    };
  }

  return null;
};

const SUBJECTS: [RegExp, (m: RegExpMatchArray) => string][] = [
  [
    /^Your post has been published on (.+?)(?: for ([\s\S]+))?$/,
    (m) =>
      `Postingan${m[2] ? ` ${m[2]}` : ''} sudah tayang di ${platformName(m[1])}`,
  ],
  [
    /^We couldn't post to (.+?) for ([\s\S]+)$/,
    (m) => `Postingan ${m[2]} belum tayang di ${platformName(m[1])}`,
  ],
  [
    /^We couldn't confirm your post on (.+)$/,
    (m) => `Cek postingan Anda di ${platformName(m[1])}`,
  ],
  [
    /^Error posting( comments)? on (\S+) for ([\s\S]+)$/,
    (m) =>
      `${m[1] ? 'Komentar' : 'Postingan'} ${
        m[3]
      } gagal tayang di ${platformName(m[2])}`,
  ],
  [
    /^Could not refresh your (\S+) channel/,
    (m) => `Sambungkan ulang akun ${platformName(m[1])} Anda`,
  ],
  [/^Streak Reminder$/, () => 'Rangkaian posting Anda hampir terputus'],
  [/^Streak Ended$/, () => 'Rangkaian posting Anda terputus'],
];

const translateSubject = (subject: string) => {
  for (const [pattern, text] of SUBJECTS) {
    const match = subject.match(pattern);
    if (match) {
      return text(match);
    }
  }
  return subject;
};

const itemRow = (item: Item) => {
  const color = { ok: '#1f8a7a', warn: '#b7791f', fail: '#c5303f' }[item.kind];
  const edge = `1px solid ${LINE}`;
  const link = item.url
    ? `<div style="padding-top:4px;"><a href="${escapeHtml(
        item.url
      )}" style="font-size:15px;line-height:22px;font-weight:600;color:${BLUE};text-decoration:underline;">Lihat postingan</a></div>`
    : '';
  return `<tr><td width="4" bgcolor="${color}" style="width:4px;background-color:${color};font-size:0;line-height:0;">&nbsp;</td><td style="padding:12px 16px;border-top:${edge};border-right:${edge};border-bottom:${edge};font-family:${BODY_FONT};"><div style="font-size:16px;line-height:22px;font-weight:600;color:${INK};word-break:break-word;">${escapeHtml(
    item.title
  )}</div><div style="font-size:15px;line-height:22px;color:${INK2};word-break:break-word;">${escapeHtml(
    item.text
  )}</div>${link}</td></tr><tr><td colspan="2" height="8" style="height:8px;font-size:0;line-height:0;">&nbsp;</td></tr>`;
};

// Minggu berjalan (WIB), hari ini diberi warna harinya
const weekStrip = (now: Date) => {
  const wib = new Date(now.getTime() + 7 * 3600 * 1000);
  const today = (wib.getUTCDay() + 6) % 7;
  const cells = DAYS.map(([label, color], i) => {
    const date = new Date(wib.getTime() + (i - today) * 86400000).getUTCDate();
    const on = i === today;
    const bg = on ? color : '#ffffff';
    return `<td align="center" bgcolor="${bg}" style="background-color:${bg};padding:9px 0 8px;border-bottom:1px solid ${NAVY};${
      i < 6 ? `border-right:1px solid ${LINE};` : ''
    }font-family:${BODY_FONT};font-size:12px;line-height:16px;color:${
      on ? INK : '#5f6676'
    };">${label}<br><span style="font-family:${TITLE_FONT};font-size:18px;line-height:22px;font-weight:${
      on ? 700 : 400
    };">${date}</span></td>`;
  });
  return `<!--hias--><table role="presentation" aria-hidden="true" width="100%" cellpadding="0" cellspacing="0" border="0" style="table-layout:fixed;"><tr>${cells.join(
    ''
  )}</tr></table><!--/hias-->`;
};

export const renderEmail = (
  subject: string,
  html: string,
  appUrl: string,
  now = new Date()
): { subject: string; html: string } => {
  const parts = html
    .replace(/^<p>([\s\S]*)<\/p>$/, '$1')
    .split('<br/>')
    .filter((part) => part.trim());
  const parsed = parts.map((part) => parseItem(part, subject));

  const title = translateSubject(subject);
  let heading = title.replace(/^\[Kelola Konten\]\s*/, '');
  let body: string;

  if (parsed.some(Boolean)) {
    const items = parsed.map(
      (item, i): Item =>
        item || {
          kind: 'warn',
          title: 'Pemberitahuan',
          text: parts[i].replace(/<[^>]+>/g, ' ').trim(),
        }
    );
    const ok = items.filter((item) => item.kind === 'ok');
    const attention = items.filter((item) => item.kind !== 'ok');
    if (items.length > 1) {
      heading = [
        ok.length ? `${ok.length} postingan sudah tayang` : '',
        attention.length ? `${attention.length} perlu dicek` : '',
      ]
        .filter(Boolean)
        .join(', ');
    }
    body = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${[
      ...attention,
      ...ok,
    ]
      .map(itemRow)
      .join('')}</table>${emailButton('Buka kalender', `${appUrl}/launches`)}`;
  } else {
    body = html.replace(
      /<a (?![^>]*style=)/g,
      `<a style="color:${BLUE};font-weight:600;" `
    );
  }

  const url = escapeHtml(appUrl);
  return {
    subject: title,
    html: `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${escapeHtml(
      title
    )}</title></head><body style="margin:0;padding:0;background-color:#eef3fc;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#eef3fc" style="background-color:#eef3fc;"><tr><td align="center" style="padding:20px 10px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="max-width:560px;background-color:#ffffff;border:1px solid ${NAVY};"><tr><td bgcolor="${NAVY}" style="background-color:${NAVY};padding:18px 24px;"><a href="${url}" style="text-decoration:none;color:#ffffff;font-family:${TITLE_FONT};font-size:20px;"><img src="https://kelolakonten.com/brand/kelola-konten-email.png" width="180" height="30" alt="Kelola Konten" style="display:block;border:0;width:180px;height:30px;"></a></td></tr><tr><td>${weekStrip(
      now
    )}</td></tr><tr><td style="padding:28px 24px 30px;font-family:${BODY_FONT};font-size:16px;line-height:25px;color:${INK2};word-break:break-word;"><h1 style="margin:0 0 18px;font-family:${TITLE_FONT};font-size:25px;line-height:32px;font-weight:500;letter-spacing:-0.02em;color:${INK};">${escapeHtml(
      heading
    )}</h1>${body}</td></tr><tr><td style="padding:18px 24px 22px;border-top:1px solid ${LINE};font-family:${BODY_FONT};font-size:13px;line-height:20px;color:#5f6676;">Email ini dikirim oleh Kelola Konten.<br>Atur email yang Anda terima di <a href="${url}/settings" style="color:${BLUE};text-decoration:underline;">pengaturan akun</a>. Butuh bantuan? Balas saja email ini.</td></tr></table></td></tr></table></body></html>`,
  };
};

export const htmlToText = (html: string) =>
  html
    .replace(/<head>[\s\S]*?<\/head>/gi, '')
    .replace(/<!--hias-->[\s\S]*?<!--\/hias-->/g, '')
    .replace(/<img [^>]*alt="([^"]*)"[^>]*>/gi, '$1')
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, '$2 ($1)')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(p|div|h1|h2|tr)>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n+/g, '\n\n')
    .trim();
