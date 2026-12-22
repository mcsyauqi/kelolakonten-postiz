import { FC } from 'react';
import { CalendarArt } from '@gitroom/frontend/components/auth/calendar.art';

export const ErrorScreen: FC<{ code?: string; message: string }> = ({
  code,
  message,
}) => (
  <div className="relative flex min-h-screen w-full items-center justify-center p-[20px] text-newTextColor">
    <div aria-hidden="true" className="absolute inset-0 flex flex-col">
      <CalendarArt />
    </div>
    <div className="relative w-full max-w-[640px] border border-[#14213b] bg-newBgColorInner px-[24px] py-[56px] text-center">
      {!!code && (
        <h1 className="text-[96px] font-[500] leading-none">{code}</h1>
      )}
      <h2 className="mt-[16px] text-[24px] font-[500]">{message}</h2>
    </div>
  </div>
);
