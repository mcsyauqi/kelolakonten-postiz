export const dynamic = 'force-dynamic';
import { Login } from '@gitroom/frontend/components/auth/login';
import { authMetadata } from '../auth.metadata';
export const metadata = authMetadata(
  'Masuk',
  'Masuk ke Kelola Konten untuk mengelola kalender konten, draf, persetujuan, dan jadwal posting media sosial tim Anda dalam satu ruang kerja.',
  '/auth/login'
);
export default async function Auth() {
  return <Login />;
}
