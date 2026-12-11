import { useChrome } from '@redhat-cloud-services/frontend-components/useChrome';

/**
 * The console language, resolved by Chrome's language detection flow
 * (RHCLOUD-52203) and exposed on the chrome API. Until that ships broadly
 * the property is undefined and we fall back to English.
 *
 * The API was renamed `language` -> `locale` in RHCLOUD-53835 without an
 * alias; read the new property while the frontend-components upgrade is
 * handled separately.
 */
export function useChromeLocale(): string {
  const chrome = useChrome() as { locale?: string } | undefined;
  return chrome?.locale ?? 'en';
}
