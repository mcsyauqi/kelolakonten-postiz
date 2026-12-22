'use client';
import * as Sentry from '@sentry/nextjs';
import './global.scss';
import { kelolaFont } from '@gitroom/frontend/app/fonts/kelola';
import { ErrorScreen } from '@gitroom/frontend/components/layout/error.screen';
import { useEffect } from 'react';

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  useEffect(() => {
    // The variables context is not mounted here (this replaces the root
    // layout), so don't gate on its DSN. Without a client this is a no-op, and
    // beforeSend already opens the report dialog for captured exceptions
    Sentry.captureException(error);
  }, [error]);
  return (
    <html>
      <body className={`${kelolaFont} light text-textColor`}>
        <ErrorScreen message="Application error: a client-side exception has occurred (see the browser console for more information)." />
      </body>
    </html>
  );
}
