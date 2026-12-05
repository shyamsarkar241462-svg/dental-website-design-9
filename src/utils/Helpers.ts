import { siteConfig } from '@/config/site';
import { Env } from '@/libs/Env';

/**
 * Resolves the public base URL of the application.
 * @returns The configured public app URL or siteConfig.url.
 */
export const getBaseUrl = (): string => {
  if (Env.NEXT_PUBLIC_APP_URL) {
    return Env.NEXT_PUBLIC_APP_URL.replace(/\/+$/, '');
  }

  return siteConfig.url.replace(/\/+$/, '');
};
