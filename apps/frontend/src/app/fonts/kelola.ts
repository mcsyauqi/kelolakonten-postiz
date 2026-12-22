import localFont from 'next/font/local';

// Same two families as kelolakonten.com (SIL Open Font License), self hosted so
// the build does not need to reach fonts.googleapis.com.
const figtree = localFont({
  src: './figtree-var-latin.woff2',
  weight: '300 900',
  display: 'swap',
});
// Headings: applied to h1-h3 in global.scss through the CSS variable
const beVietnam = localFont({
  src: './bvp-500-latin.woff2',
  weight: '400 600',
  display: 'swap',
  variable: '--font-heading',
});

export const kelolaFont = `${figtree.className} ${beVietnam.variable}`;
