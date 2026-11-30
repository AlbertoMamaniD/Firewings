import { describe, expect, it } from 'vitest';

import { resolveSiteConfig } from '@/config/site';
import { businessProfile } from '@/content/business';
import {
  assertReleaseGate,
  formatBobPrice,
  isSafeHttpsUrl,
  normalizeWhatsAppNumber,
  validateReleaseGate,
} from '@/domain/validation';

import { syntheticConflictProfile, syntheticVerifiedProfile } from '../fixtures/business-fixtures';

describe('site configuration', () => {
  it('defaults to preview mode when env is empty or unknown', () => {
    expect(resolveSiteConfig({}).mode).toBe('preview');
    expect(resolveSiteConfig({ PUBLIC_SITE_MODE: 'staging' }).mode).toBe('preview');
    expect(resolveSiteConfig({ PUBLIC_SITE_MODE: 'production' }).mode).toBe('production');
  });
});

describe('URL and WhatsApp validators', () => {
  it('accepts safe HTTPS URLs and rejects unsafe protocols or disallowed hosts', () => {
    expect(isSafeHttpsUrl('https://firewingstarija.com')).toBe(true);
    expect(isSafeHttpsUrl('https://www.instagram.com/firewingsbol/', ['instagram.com'])).toBe(true);
    expect(isSafeHttpsUrl('https://evil.example/instagram.com', ['instagram.com'])).toBe(false);
    expect(isSafeHttpsUrl('http://firewingstarija.com')).toBe(false);
    expect(isSafeHttpsUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpsUrl('https://user:pass@firewingstarija.com')).toBe(false);
  });

  it('normalizes valid Bolivian WhatsApp numbers without symbols and rejects invalid ones', () => {
    expect(normalizeWhatsAppNumber('+591 64301298')).toBe('59164301298');
    expect(normalizeWhatsAppNumber('+591 700-12345')).toBe('59170012345');
    expect(normalizeWhatsAppNumber('591 4664 1234')).toBeNull();
    expect(normalizeWhatsAppNumber('00000000')).toBeNull();
    expect(normalizeWhatsAppNumber('abc')).toBeNull();
  });

  it('formats BOB centavos cleanly', () => {
    expect(formatBobPrice(3500)).toBe('Bs 35');
    expect(formatBobPrice(3550)).toBe('Bs 35,50');
    expect(formatBobPrice(4205)).toBe('Bs 42,05');
    expect(() => formatBobPrice(-100)).toThrow(RangeError);
  });
});

describe('release gate rules', () => {
  it('allows current Fire Wings profile in preview mode with asset approval warnings', () => {
    const result = validateReleaseGate({
      mode: 'preview',
      siteUrl: null,
      ownerApproved: false,
      profile: businessProfile,
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
    expect(result.warnings.length).toBeGreaterThan(0);
  });

  it('blocks production mode until owner approval, vector logo, and real photography are confirmed', () => {
    const result = validateReleaseGate({
      mode: 'production',
      siteUrl: 'https://firewingstarija.com',
      ownerApproved: false,
      profile: businessProfile,
    });

    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThanOrEqual(3);
    expect(() =>
      assertReleaseGate({
        mode: 'production',
        siteUrl: 'https://firewingstarija.com',
        ownerApproved: false,
        profile: businessProfile,
      }),
    ).toThrow(/Release gate failed/);
  });

  it('blocks production mode when fields are in conflict or domain is localhost/example.com', () => {
    const conflictResult = validateReleaseGate({
      mode: 'production',
      siteUrl: 'https://example.com',
      ownerApproved: true,
      profile: syntheticConflictProfile,
    });

    expect(conflictResult.valid).toBe(false);
    expect(conflictResult.errors.some((err) => err.includes('example.com'))).toBe(true);
    expect(conflictResult.errors.some((err) => err.includes('WhatsApp'))).toBe(true);
  });

  it('passes production gate only when all verified fields, assets, domain, and owner approval exist', () => {
    const result = validateReleaseGate({
      mode: 'production',
      siteUrl: 'https://firewingstarija.com',
      ownerApproved: true,
      profile: syntheticVerifiedProfile,
    });

    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });
});
