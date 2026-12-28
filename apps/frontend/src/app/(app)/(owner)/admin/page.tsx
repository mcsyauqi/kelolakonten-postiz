export const dynamic = 'force-dynamic';
import { UsageComponent } from '@gitroom/frontend/components/admin/usage.component';
import { internalFetch } from '@gitroom/helpers/utils/internal.fetch';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Admin | Kelola Konten',
  description: '',
  robots: { index: false, follow: false },
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ cari?: string; hal?: string; semua?: string }>;
}) {
  const { cari, hal, semua } = await searchParams;
  const search = String(cari || '');
  const all = semua === '1';
  const response = await internalFetch(
    `/admin/usage?${new URLSearchParams({
      search,
      page: String(hal || 1),
      ...(all ? { all: '1' } : {}),
    })}`
  );

  // the backend decides who the owner is, everyone else sees a missing page
  if (response.status >= 400 && response.status < 500) {
    notFound();
  }
  if (!response.ok) {
    throw new Error('Failed to load usage');
  }

  return (
    <UsageComponent data={await response.json()} search={search} all={all} />
  );
}
