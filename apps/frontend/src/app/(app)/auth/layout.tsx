import { getT } from '@gitroom/react/translation/get.translation.service.backend';

export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import loadDynamic from 'next/dynamic';
import { TestimonialComponent } from '@gitroom/frontend/components/auth/testimonial.component';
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
      <div className="bg-[#0E0E0E] flex flex-1 p-[12px] gap-[12px] min-h-screen w-screen text-white">
        {/*<style>{`html, body {overflow-x: hidden;}`}</style>*/}
        <ReturnUrlComponent />
        <div className="flex flex-col py-[40px] px-[20px] flex-1 lg:w-[600px] lg:flex-none rounded-[12px] text-white p-[12px] bg-[#1A1919]">
          <div className="w-full max-w-[440px] mx-auto justify-center gap-[20px] h-full flex flex-col text-white">
            <LogoTextComponent />
            <a className="text-[12px] text-[#9CA3AF] hover:text-white" href="https://github.com/mcsyauqi/kelolakonten-postiz" target="_blank" rel="noreferrer">Kode sumber aplikasi · AGPL-3.0</a>
            <div className="flex">{children}</div>
            <p className="text-[12px] leading-[1.6] text-[#9CA3AF]">
              Kelola Konten adalah ruang kerja konten media sosial berbahasa
              Indonesia untuk UMKM, kreator, dan agensi. Susun kalender konten,
              simpan draf, minta persetujuan klien, lalu jadwalkan posting dari
              satu tempat. Butuh bantuan? Kunjungi{' '}
              <a className="underline hover:text-white" href="https://kelolakonten.com/">
                kelolakonten.com
              </a>
              .
            </p>
          </div>
        </div>
        <div className="text-[36px] flex-1 pt-[88px] hidden lg:flex flex-col items-center">
          <div className="text-center">
            Ruang kerja konten sosial untuk tim Indonesia
            <br />
            dengan status koneksi yang dapat diperiksa
          </div>
          <TestimonialComponent />
        </div>
      </div>
    </MantineWrapper>
  );
}
