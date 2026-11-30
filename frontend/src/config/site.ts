import type { SiteMode } from '@/domain/business';

export interface SiteConfig {
  readonly mode: SiteMode;
  readonly siteUrl: string | null;
  readonly ownerApproved: boolean;
  readonly analyticsEnabled: boolean;
  readonly lang: 'es-BO';
}

interface RawEnv {
  readonly PUBLIC_SITE_MODE?: string | undefined;
  readonly PUBLIC_SITE_URL?: string | undefined;
  readonly PUBLIC_OWNER_APPROVED?: string | undefined;
  readonly PUBLIC_ANALYTICS_ENABLED?: string | undefined;
}

export function resolveSiteConfig(env: RawEnv): SiteConfig {
  const mode: SiteMode = env.PUBLIC_SITE_MODE?.trim() === 'production' ? 'production' : 'preview';
  const rawUrl = env.PUBLIC_SITE_URL?.trim();
  const siteUrl = rawUrl && rawUrl.length > 0 ? rawUrl : null;
  const ownerApproved = env.PUBLIC_OWNER_APPROVED?.trim().toLowerCase() === 'true';
  const analyticsEnabled = env.PUBLIC_ANALYTICS_ENABLED?.trim().toLowerCase() === 'true';

  return {
    mode,
    siteUrl,
    ownerApproved,
    analyticsEnabled,
    lang: 'es-BO',
  };
}

export const siteConfig: SiteConfig = resolveSiteConfig({
  PUBLIC_SITE_MODE: import.meta.env.PUBLIC_SITE_MODE,
  PUBLIC_SITE_URL: import.meta.env.PUBLIC_SITE_URL,
  PUBLIC_OWNER_APPROVED: import.meta.env.PUBLIC_OWNER_APPROVED,
  PUBLIC_ANALYTICS_ENABLED: import.meta.env.PUBLIC_ANALYTICS_ENABLED,
});
