const waitlist = document.querySelector('[data-waitlist]');
if (waitlist) {
  const button = waitlist.querySelector('button');
  const message = waitlist.querySelector('[data-form-message]');
  const email = waitlist.querySelector('input[type="email"]');
  const role = waitlist.querySelector('[name="role"]');
  const consent = waitlist.querySelector('[name="consent"]');
  const setMessage = (text, state) => {
    message.textContent = text;
    message.dataset.state = state;
    message.setAttribute('aria-live', 'polite');
  };
  waitlist.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!email?.checkValidity()) {
      email?.setAttribute('aria-invalid', 'true');
      setMessage('Masukkan alamat email yang valid.', 'error');
      window.kelolaTrack?.('waitlist_submit_error', { error: 'email_invalid' });
      email?.focus();
      return;
    }
    if (consent && !consent.checked) {
      setMessage('Centang persetujuan agar kami dapat mengirim kabar beta.', 'error');
      window.kelolaTrack?.('waitlist_submit_error', { error: 'consent_required' });
      consent.focus();
      return;
    }
    email?.removeAttribute('aria-invalid');
    window.kelolaGrantAnalytics?.();
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    setMessage('Menyimpan alamat email...', 'pending');
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'content-type': 'application/json', accept: 'application/json' },
        body: JSON.stringify({ email: email.value.trim(), role: role?.value || 'UMKM', consent: Boolean(consent?.checked) })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        window.kelolaTrack?.('waitlist_submit_error', { error: result.error || 'request_failed' });
        if (result.error === 'email_invalid') setMessage('Masukkan alamat email yang valid.', 'error');
        else if (result.error === 'rate_limited') setMessage('Terlalu banyak percobaan. Coba lagi sebentar lagi.', 'error');
        else setMessage('Belum tersimpan. Coba lagi atau hubungi kami lewat WhatsApp.', 'error');
        return;
      }
      waitlist.reset();
      window.kelolaTrack?.('waitlist_submit_success', { role: role?.value || 'UMKM', duplicate: Boolean(result.duplicate) });
      setMessage(result.duplicate ? 'Email ini sudah ada di daftar tunggu.' : 'Terima kasih. Kami simpan alamatmu untuk kabar beta berikutnya.', 'success');
    } catch {
      window.kelolaTrack?.('waitlist_submit_error', { error: 'network_error' });
      setMessage('Belum tersambung. Coba lagi atau hubungi kami lewat WhatsApp.', 'error');
    } finally {
      button.disabled = false;
      button.removeAttribute('aria-busy');
    }
  });
}

const menu = document.querySelector('[data-menu]');
const nav = document.querySelector('[data-nav]');
if (menu && nav) {
  menu.setAttribute('aria-expanded', 'false');
  menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
  });
}

// Dropdown menu utama: satu terbuka, tertutup dengan Esc, klik luar, atau fokus keluar.
const drops = [...document.querySelectorAll('.nav-drop')];
drops.forEach((drop) => {
  drop.addEventListener('toggle', () => { if (drop.open && !nav.classList.contains('open')) drops.forEach((d) => { if (d !== drop) d.open = false; }); });
  drop.addEventListener('focusout', (event) => { if (event.relatedTarget && !nav.classList.contains('open') && !drop.contains(event.relatedTarget)) drop.open = false; });
});
document.addEventListener('click', (event) => drops.forEach((d) => { if (!d.contains(event.target)) d.open = false; }));
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const drop = drops.find((d) => d.open);
  if (drop) { drop.open = false; drop.querySelector('summary').focus(); }
  else if (nav?.classList.contains('open')) { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.focus(); }
});

document.querySelectorAll('[data-engagement-form]').forEach((form) => form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const followers = Number(form.followers.value);
  const interactions = ['likes', 'comments', 'saves', 'shares'].map((name) => Number(form.elements.namedItem(name).value || 0));
  const hasReach = form.reach.value.trim() !== '';
  const denominator = hasReach ? Number(form.reach.value) : followers;
  if (!Number.isFinite(denominator) || denominator <= 0 || interactions.some((value) => !Number.isFinite(value) || value < 0)) return;
  const rate = (interactions.reduce((sum, value) => sum + value, 0) / denominator * 100).toFixed(2);
  const result = form.parentElement?.querySelector('[data-tool-result]');
  if (!result) return;
  result.replaceChildren();
  const strong = document.createElement('strong');
  strong.textContent = `${Number(rate).toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}%`;
  const text = document.createElement('span');
  text.textContent = `Interaksi dibagi ${hasReach ? 'reach' : 'pengikut'} x 100. Bandingkan hanya dengan penyebut, komponen interaksi, dan periode yang sama.`;
  result.append(strong, document.createElement('br'), text);
  const cta = form.parentElement?.querySelector('[data-engagement-cta]');
  if (cta) cta.hidden = false;
  window.kelolaTrack?.('calculator_completed', { tool: 'cek_engagement_rate', result: Number(rate) });
}));

document.querySelectorAll('[data-calendar-form]').forEach((form) => form.addEventListener('submit', (event) => {
  event.preventDefault();
  const month = form.month.value;
  const goal = form.goal.value;
  const formats = ['Edukasi', 'Bukti proses', 'Penawaran', 'Cerita pelanggan', 'Di balik layar', 'Tanya jawab', 'Repurpose'];
  const result = form.parentElement?.querySelector('[data-tool-result]');
  if (!result) return;
  result.replaceChildren();
  const title = document.createElement('strong');
  title.textContent = `Rencana ${month}`;
  result.append(title, document.createElement('br'));
  formats.forEach((item, index) => {
    const line = document.createElement('span');
    line.textContent = `${index + 1}. ${item} untuk ${goal}`;
    result.append(line);
    if (index < formats.length - 1) result.append(document.createElement('br'));
  });
  const copyButton = form.parentElement?.querySelector('[data-copy-calendar]');
  if (copyButton) copyButton.dataset.copyPeriod = month === '30 hari' ? '30_hari' : '7_hari';
  if (copyButton) copyButton.dataset.copyText = Array.from(result.querySelectorAll('span')).map((line) => line.textContent).join('\n');
}));

document.querySelectorAll('[data-copy-calendar]').forEach((button) => button.addEventListener('click', async () => {
  const text = button.dataset.copyText || button.closest('.tool-grid')?.querySelector('[data-tool-result]')?.innerText || '';
  try {
    await navigator.clipboard.writeText(text);
    window.kelolaTrack?.('template_copied', { tool: 'template_kalender', method: 'clipboard', period: button.dataset.copyPeriod || '7_hari' });
    button.textContent = 'Tersalin';
    setTimeout(() => { button.textContent = 'Salin kerangka'; }, 1800);
  } catch {
    button.textContent = 'Salin gagal, pilih teks manual';
  }
}));

// Tombol kembali ke atas + progress bar baca (cycle #81). Semua halaman memuat app.js,
// jadi artikel baru otomatis ikut tanpa mengubah HTML-nya.
if (!document.querySelector('script[data-ux-btt]')) {
  const uxBtt = document.createElement('script');
  uxBtt.src = '/ux-btt.js';
  uxBtt.defer = true;
  Object.assign(uxBtt.dataset, { uxBtt: '1', color: '#1e5bd8', fg: '#ffffff', radius: '10px', label: 'Kembali ke atas' });
  document.body.appendChild(uxBtt);
}

// Daftar isi artikel: tandai bagian yang sedang dibaca (aria-current, gaya di articles.css). Wajib di semua artikel.
const daftarIsi = document.querySelector('.article-toc');
if (daftarIsi) {
  const bagian = [...daftarIsi.querySelectorAll('a[href^="#"]')]
    .map((tautan) => ({ tautan, judul: document.getElementById(decodeURIComponent(tautan.hash.slice(1))) }))
    .filter((b) => b.judul);
  let raf = 0;
  let aktif = null;
  // Judul yang diklik mendarat di scroll-padding + scroll-margin, jadi garis baca harus di bawah titik itu.
  const garisBaca = (judul) =>
    Math.max(140, 16 + (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) + (parseFloat(getComputedStyle(judul).scrollMarginTop) || 0));
  const tandai = () => {
    raf = 0;
    let kini = bagian[0];
    for (const b of bagian) if (b.judul.getBoundingClientRect().top <= garisBaca(b.judul)) kini = b;
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) kini = bagian[bagian.length - 1];
    if (kini.tautan === aktif) return;
    aktif?.removeAttribute('aria-current');
    aktif = kini.tautan;
    aktif.setAttribute('aria-current', 'true');
    // Geser kotak daftar isinya saja, jangan halamannya.
    if (daftarIsi.scrollHeight > daftarIsi.clientHeight) {
      const a = aktif.getBoundingClientRect();
      const w = daftarIsi.getBoundingClientRect();
      if (a.top < w.top + 40 || a.bottom > w.bottom - 40) daftarIsi.scrollTop += a.top - w.top - w.height / 2;
    }
  };
  const jadwalkan = () => { if (!raf) raf = requestAnimationFrame(tandai); };
  if (bagian.length) {
    tandai();
    addEventListener('scroll', jadwalkan, { passive: true });
    addEventListener('resize', jadwalkan, { passive: true });
  }
}
