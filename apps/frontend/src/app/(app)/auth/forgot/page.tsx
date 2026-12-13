export const dynamic = 'force-dynamic';
import { Forgot } from '@gitroom/frontend/components/auth/forgot';
import { authMetadata } from '../auth.metadata';
export const metadata = authMetadata(
  'Lupa Kata Sandi',
  'Lupa kata sandi akun Kelola Konten? Masukkan email Anda untuk menerima tautan atur ulang kata sandi dan kembali ke ruang kerja konten Anda.',
  '/auth/forgot'
);
export default async function Auth() {
  return <Forgot />;
}
