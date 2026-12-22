import './global.scss';
import type { Metadata } from 'next';
import { kelolaFont } from '@gitroom/frontend/app/fonts/kelola';
import { ErrorScreen } from '@gitroom/frontend/components/layout/error.screen';

export const metadata: Metadata = {
  title: '404: This page could not be found.',
};

// Unknown addresses match none of the root layouts, so this file brings its own <html>
export default function GlobalNotFound() {
  return (
    <html lang="id">
      <body className={`${kelolaFont} light text-textColor`}>
        <ErrorScreen code="404" message="This page could not be found." />
      </body>
    </html>
  );
}
