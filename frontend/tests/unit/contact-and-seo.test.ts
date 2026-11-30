import { describe, expect, it } from 'vitest';

import { businessProfile } from '@/content/business';
import { buildVerifiedExternalUrl, buildWhatsAppUrl } from '@/features/contact/contact-link';
import { buildLocalBusinessJsonLd, buildPageMetadata } from '@/lib/seo';

import { syntheticConflictProfile, syntheticVerifiedProfile } from '../fixtures/business-fixtures';

describe('contact link builders', () => {
  it('returns null for unverified or conflicting WhatsApp numbers', () => {
    expect(
      buildWhatsAppUrl(businessProfile.whatsapp, businessProfile.whatsappPrefillText),
    ).toBeNull();
    expect(buildWhatsAppUrl(syntheticConflictProfile.whatsapp)).toBeNull();
  });

  it('builds a properly encoded wa.me URL for a verified number', () => {
    const url = buildWhatsAppUrl(
      syntheticVerifiedProfile.whatsapp,
      syntheticVerifiedProfile.whatsappPrefillText,
    );

    expect(url).toBe(
      'https://wa.me/59170012345?text=Hola%20FireWings%2C%20quisiera%20consultar%20por%20las%20alitas%20disponibles.',
    );
  });

  it('builds verified external social URLs only when host matches allowlist', () => {
    expect(buildVerifiedExternalUrl(syntheticVerifiedProfile.instagram, ['instagram.com'])).toBe(
      'https://www.instagram.com/firewingstarija_fixture',
    );
    expect(
      buildVerifiedExternalUrl(syntheticVerifiedProfile.instagram, ['facebook.com']),
    ).toBeNull();
    expect(buildVerifiedExternalUrl(businessProfile.instagram, ['instagram.com'])).toBeNull();
  });
});

describe('SEO metadata and JSON-LD builders', () => {
  it('enforces noindex and omits canonical in preview mode', () => {
    const meta = buildPageMetadata({
      mode: 'preview',
      siteUrl: 'https://firewingstarija.com',
      pathname: '/',
      title: 'FireWings Tarija — Propuesta',
      description: 'Descripción conceptual.',
    });

    expect(meta.robots).toBe('noindex, nofollow');
    expect(meta.canonicalUrl).toBeNull();
  });

  it('emits indexable metadata and absolute canonical in production mode', () => {
    const meta = buildPageMetadata({
      mode: 'production',
      siteUrl: 'https://firewingstarija.com',
      pathname: '/',
      title: 'FireWings Tarija',
      description: 'Alitas crocantes en Tarija.',
    });

    expect(meta.robots).toBe('index, follow');
    expect(meta.canonicalUrl).toBe('https://firewingstarija.com/');
  });

  it('omits JSON-LD in preview mode and emits only verified fields in production', () => {
    expect(buildLocalBusinessJsonLd(businessProfile, null, 'preview')).toBeNull();

    const jsonLd = buildLocalBusinessJsonLd(
      syntheticVerifiedProfile,
      'https://firewingstarija.com',
      'production',
    );

    expect(jsonLd).not.toBeNull();
    expect(jsonLd?.['@type']).toBe('FastFoodRestaurant');
    expect(jsonLd?.address?.addressLocality).toBe('Tarija');
    expect(jsonLd?.sameAs).toEqual(['https://www.instagram.com/firewingstarija_fixture']);
    expect(jsonLd).not.toHaveProperty('aggregateRating');
    expect(jsonLd).not.toHaveProperty('priceRange');
  });
});
