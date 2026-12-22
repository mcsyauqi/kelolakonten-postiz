'use client';

import {
  DetailedHTMLProps,
  FC,
  InputHTMLAttributes,
  ReactNode,
  useEffect,
  useId,
  useMemo,
  useState,
} from 'react';
import { clsx } from 'clsx';
import { useFormContext, useWatch } from 'react-hook-form';
import { TranslatedLabel } from '../translation/translated-label';
import { useT } from '../translation/get.transation.service.client';

// ponytail: class-validator and a few backend errors arrive in English; map the common
// shapes here so every form that uses <Input> shows them in the user's language.
export const localizeFormError = (
  msg: string | undefined,
  t: ReturnType<typeof useT>
) => {
  if (!msg || typeof msg !== 'string') return msg;
  let m: RegExpMatchArray | null;
  if (/ must be an email$/.test(msg))
    return t('validation_email', 'Enter a valid email address');
  if ((m = msg.match(/ must be longer than or equal to (\d+) characters?$/)))
    return t('validation_min_length', 'Must be at least {{n}} characters', {
      n: m[1],
    });
  if ((m = msg.match(/ must be shorter than or equal to (\d+) characters?$/)))
    return t('validation_max_length', 'Must be at most {{n}} characters', {
      n: m[1],
    });
  if (/ should not be empty$| must be a string$/.test(msg))
    return t('validation_required', 'This field is required');
  if (/ must be one of the following values/.test(msg))
    return t('validation_choose_option', 'Choose one of the options');
  if (/ must be a URL address$/.test(msg))
    return t('validation_url', 'Enter a valid URL');
  if (msg === 'Invalid user name or password')
    return t('invalid_email_or_password', 'Incorrect email or password');
  if (msg === 'Email already exists')
    return t('email_already_registered', 'This email is already registered. Sign in instead.');
  if (msg === 'Registration is disabled')
    return t('registration_disabled', 'Registration is currently closed');
  if (msg === 'Passwords do not match')
    return t('validation_passwords_do_not_match', 'Passwords do not match');
  return msg;
};

export const Input: FC<
  DetailedHTMLProps<InputHTMLAttributes<HTMLInputElement>, HTMLInputElement> & {
    removeError?: boolean;
    error?: any;
    disableForm?: boolean;
    customUpdate?: () => void;
    label: string;
    name: string;
    icon?: ReactNode;
    translationKey?: string;
    translationParams?: Record<string, string | number>;
  }
> = (props) => {
  const {
    label,
    icon,
    removeError,
    customUpdate,
    className,
    disableForm,
    error,
    translationKey,
    translationParams,
    ...rest
  } = props;
  const t = useT();
  const form = useFormContext();
  const isPassword = rest.type === 'password';
  const [revealed, setRevealed] = useState(false);
  const generatedId = useId();
  const inputId = rest.id || generatedId;
  const err = useMemo(() => {
    if (error) return error;
    if (!form || !form.formState.errors[props?.name!]) return;
    return form?.formState?.errors?.[props?.name!]?.message! as string;
  }, [form?.formState?.errors?.[props?.name!]?.message, error]);
  const watch = customUpdate ? form?.watch(props.name) : null;
  useEffect(() => {
    if (customUpdate) {
      customUpdate();
    }
  }, [watch]);
  return (
    <div className="flex flex-col gap-[6px]">
      {!!label && (
        <label htmlFor={inputId} className="text-[14px]">
          <TranslatedLabel
            label={label}
            translationKey={translationKey}
            translationParams={translationParams}
          />
        </label>
      )}
      <div
        className={clsx(
          'bg-newBgColorInner h-[42px] border-newTableBorder border rounded-[8px] text-textColor placeholder-textColor flex items-center justify-center',
          className
        )}
      >
        {icon && <div className="ps-[16px]">{icon}</div>}
        <input
          className={clsx(
            'h-full bg-transparent outline-none flex-1 text-[14px] text-textColor',
            icon ? 'pl-[8px] pe-[16px]' : 'px-[16px]',
            isPassword && 'pe-[4px]'
          )}
          {...(disableForm ? {} : form.register(props.name))}
          id={inputId}
          aria-invalid={err ? true : undefined}
          {...rest}
          {...(isPassword ? { type: revealed ? 'text' : 'password' } : {})}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setRevealed((value) => !value)}
            aria-label={
              revealed
                ? t('hide_password', 'Hide password')
                : t('show_password', 'Show password')
            }
            aria-pressed={revealed}
            className="h-full px-[12px] flex items-center text-textItemBlur hover:text-textColor"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
              {revealed && <line x1="3" y1="3" x2="21" y2="21" />}
            </svg>
          </button>
        )}
      </div>
      {!removeError && (
        <div className="text-red-600 dark:text-red-400 text-[12px]" role={err ? 'alert' : undefined}>
          {localizeFormError(err, t) || <>&nbsp;</>}
        </div>
      )}
    </div>
  );
};
