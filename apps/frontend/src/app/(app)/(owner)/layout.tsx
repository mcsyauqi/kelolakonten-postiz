import { LayoutComponent } from '@gitroom/frontend/components/new-layout/layout.component';
import { internalFetch } from '@gitroom/helpers/utils/internal.fetch';
import { notFound } from 'next/navigation';

// LayoutComponent only renders its children after the user loads in the browser,
// so a real 404 status has to be decided here, above it.
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const response = await internalFetch('/user/self');
  if (!response.ok || !(await response.json()).owner) {
    notFound();
  }

  return <LayoutComponent>{children}</LayoutComponent>;
}
