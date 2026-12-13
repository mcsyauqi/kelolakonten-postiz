import { Metadata } from 'next';
import { isGeneralServerSide } from '@gitroom/helpers/utils/is.general.server.side';

// Judul, deskripsi, Open Graph dan kartu X untuk halaman auth publik (audit Ahrefs 2026-12-13).
const image = {
  url: 'https://kelolakonten.com/og-default.png',
  width: 1200,
  height: 630,
  alt: 'Logo Kelola Konten dengan tagline Jadwalkan konten tanpa pindah tab',
};

export function authMetadata(
  label: string,
  description: string,
  path: string
): Metadata {
  const brand = isGeneralServerSide() ? 'Kelola Konten' : 'Gitroom';
  const title = `${label} | ${brand}`;
  const url = `https://app.kelolakonten.com${path}`;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: brand,
      type: 'website',
      locale: 'id_ID',
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
    },
  };
}
