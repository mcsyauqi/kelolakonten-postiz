import { getT } from '@gitroom/react/translation/get.translation.service.backend';

export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import loadDynamic from 'next/dynamic';
import { CalendarArt } from '@gitroom/frontend/components/auth/calendar.art';
import { LogoTextComponent } from '@gitroom/frontend/components/ui/logo-text.component';
import { MantineWrapper } from '@gitroom/react/helpers/mantine.wrapper';
import { Toaster } from '@gitroom/react/toaster/toaster';
const ReturnUrlComponent = loadDynamic(() => import('./return.url.component'));
export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  const t = await getT();

  return (
    <MantineWrapper>
      <Toaster />
      <div className="bg-newBgColorInner flex flex-1 min-h-screen w-full text-newTextColor">
        {/*<style>{`html, body {overflow-x: hidden;}`}</style>*/}
        <ReturnUrlComponent />
        <div className="flex flex-col py-[40px] px-[20px] flex-1 lg:w-[600px] lg:flex-none lg:border-e border-newTableBorder">
          <div className="w-full max-w-[440px] mx-auto justify-center gap-[20px] h-full flex flex-col">
            <LogoTextComponent />
            <a className="text-[12px] text-textItemBlur hover:text-newTextColor" href="https://github.com/mcsyauqi/kelolakonten-postiz" target="_blank" rel="noreferrer">Kode sumber aplikasi · AGPL-3.0</a>
            <div className="flex">{children}</div>
            <p className="text-[12px] leading-[1.6] text-textItemBlur">
              Kelola Konten adalah ruang kerja konten media sosial berbahasa
              Indonesia untuk UMKM, kreator, dan agensi. Susun kalender konten,
              simpan draf, minta persetujuan klien, lalu jadwalkan posting dari
              satu tempat. Butuh bantuan? Kunjungi{' '}
              <a className="underline hover:text-newTextColor" href="https://kelolakonten.com/">
                kelolakonten.com
              </a>
              .
            </p>
          </div>
        </div>
        <div className="flex-1 hidden lg:flex flex-col bg-newBgColor">
          <h2 className="font-[500] text-[clamp(28px,2.7vw,40px)] leading-[1.15] text-center text-balance px-[40px] py-[56px]">
            Ruang kerja konten sosial untuk tim Indonesia
            <br />
            dengan status koneksi yang dapat diperiksa
          </h2>
          <CalendarArt />
        </div>
      </div>
    </MantineWrapper>
  );
}
