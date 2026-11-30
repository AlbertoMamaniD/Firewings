import { describe, expect, it } from 'vitest';

import { businessProfile } from '@/content/business';
import {
  buildInstagramReelEmbedUrl,
  buildVerifiedExternalUrl,
  buildWhatsAppUrl,
} from '@/features/contact/contact-link';
import { buildLocalBusinessJsonLd, buildPageMetadata } from '@/lib/seo';

import { syntheticConflictProfile, syntheticVerifiedProfile } from '../fixtures/business-fixtures';

describe('contact link builders', () => {
  it('returns null for unverified or conflicting WhatsApp numbers', () => {
    expect(buildWhatsAppUrl(syntheticConflictProfile.whatsapp)).toBeNull();
    expect(
      buildWhatsAppUrl({ value: null, status: 'unverified', sourceIds: [], checkedAt: null }),
    ).toBeNull();
  });

  it('builds a properly encoded wa.me URL for verified official Fire Wings WhatsApp', () => {
    const officialUrl = buildWhatsAppUrl(
      businessProfile.whatsapp,
      businessProfile.whatsappPrefillText,
    );
    expect(officialUrl).toMatch(/^https:\/\/wa\.me\/59164301298\?text=/);

    const customUrl = buildWhatsAppUrl(
      syntheticVerifiedProfile.whatsapp,
      syntheticVerifiedProfile.whatsappPrefillText,
      'Consulta por combos de alitas',
    );
    expect(customUrl).toBe('https://wa.me/59170012345?text=Consulta%20por%20combos%20de%20alitas');
  });

  it('builds verified external social URLs only when host matches allowlist', () => {
    expect(buildVerifiedExternalUrl(businessProfile.instagram, ['instagram.com'])).toBe(
      'https://www.instagram.com/firewingsbol/',
    );
    expect(buildVerifiedExternalUrl(businessProfile.instagram, ['facebook.com'])).toBeNull();
    expect(buildVerifiedExternalUrl(businessProfile.facebook, ['facebook.com'])).toBeNull();
  });

  it('converts verified Instagram Reel URLs into canonical embed URLs and rejects invalid ones', () => {
    expect(
      buildInstagramReelEmbedUrl({
        value: 'https://www.instagram.com/reel/DYYQBRPA72q/?avpt=tracking',
        status: 'verified',
        sourceIds: ['test'],
        checkedAt: '2026-11-30',
      }),
    ).toBe('https://www.instagram.com/reel/DYYQBRPA72q/embed/');

    expect(
      buildInstagramReelEmbedUrl({
        value: 'https://evil.example/reel/DYYQBRPA72q/',
        status: 'verified',
        sourceIds: ['test'],
        checkedAt: '2026-11-30',
      }),
    ).toBeNull();

    expect(
      buildInstagramReelEmbedUrl({
        value: 'https://www.instagram.com/reel/DYYQBRPA72q/',
        status: 'unverified',
        sourceIds: [],
        checkedAt: null,
      }),
    ).toBeNull();
  });
});

describe('SEO metadata and JSON-LD builders', () => {
  it('enforces noindex and omits canonical in preview mode', () => {
    const meta = buildPageMetadata({
      mode: 'preview',
      siteUrl: 'https://firewingstarija.com',
      pathname: '/',
      title: 'Fire Wings Tarija — Propuesta',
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
      title: 'Fire Wings Tarija',
      description: 'Alitas con sabor intenso en Tarija.',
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
    expect(jsonLd?.sameAs).toEqual(['https://www.instagram.com/firewingsbol']);
    expect(jsonLd).not.toHaveProperty('aggregateRating');
    expect(jsonLd).not.toHaveProperty('priceRange');
  });
});
