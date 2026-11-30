import type { BusinessProfile, SiteMode } from '@/domain/business';
import { isSafeHttpsUrl, isVerified } from '@/domain/validation';
import { buildVerifiedExternalUrl } from '@/features/contact/contact-link';

export interface PageMetadataInput {
  readonly mode: SiteMode;
  readonly siteUrl: string | null;
  readonly pathname: string;
  readonly title: string;
  readonly description: string;
}

export interface PageMetadata {
  readonly title: string;
  readonly description: string;
  readonly robots: string;
  readonly canonicalUrl: string | null;
  readonly ogType: 'website';
  readonly ogLocale: 'es_BO';
}

export function buildPageMetadata(input: PageMetadataInput): PageMetadata {
  const isProduction = input.mode === 'production';
  const normalizedPath = input.pathname.startsWith('/') ? input.pathname : `/${input.pathname}`;

  const canonicalUrl =
    isProduction && input.siteUrl && isSafeHttpsUrl(input.siteUrl)
      ? new URL(normalizedPath, input.siteUrl).toString()
      : null;

  return {
    title: input.title,
    description: input.description,
    robots: isProduction ? 'index, follow' : 'noindex, nofollow',
    canonicalUrl,
    ogType: 'website',
    ogLocale: 'es_BO',
  };
}

export interface LocalBusinessJsonLd {
  readonly '@context': 'https://schema.org';
  readonly '@type': 'FastFoodRestaurant' | 'LocalBusiness';
  readonly name: string;
  readonly url?: string;
  readonly address?: {
    readonly '@type': 'PostalAddress';
    readonly streetAddress?: string;
    readonly addressLocality: string;
    readonly addressRegion: string;
    readonly addressCountry: 'BO';
  };
  readonly servesCuisine?: string;
  readonly sameAs?: readonly string[];
}

/**
 * Emits Schema.org JSON-LD strictly from verified data.
 * Returns null in preview mode so conceptual proposals are not emitted as live listings.
 */
export function buildLocalBusinessJsonLd(
  profile: BusinessProfile,
  siteUrl: string | null,
  mode: SiteMode,
): LocalBusinessJsonLd | null {
  if (mode !== 'production') {
    return null;
  }

  const schemaType =
    isVerified(profile.sector) && profile.sector.value === 'food'
      ? 'FastFoodRestaurant'
      : 'LocalBusiness';

  const sameAs: string[] = [];
  const instagramUrl = buildVerifiedExternalUrl(profile.instagram, ['instagram.com']);
  const facebookUrl = buildVerifiedExternalUrl(profile.facebook, ['facebook.com']);
  if (instagramUrl) sameAs.push(instagramUrl);
  if (facebookUrl) sameAs.push(facebookUrl);

  const address = isVerified(profile.location)
    ? {
        '@type': 'PostalAddress' as const,
        ...(isVerified(profile.address) ? { streetAddress: profile.address.value } : {}),
        addressLocality: 'Tarija',
        addressRegion: 'Tarija',
        addressCountry: 'BO' as const,
      }
    : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': schemaType,
    name: profile.name,
    ...(siteUrl && isSafeHttpsUrl(siteUrl) ? { url: siteUrl } : {}),
    ...(address ? { address } : {}),
    ...(schemaType === 'FastFoodRestaurant'
      ? { servesCuisine: 'Alitas de pollo y comida rapida' }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}
