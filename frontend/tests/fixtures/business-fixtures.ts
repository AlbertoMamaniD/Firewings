import type { BusinessProfile } from '@/domain/business';

/**
 * Synthetic fixtures exclusively for unit tests. Never imported into public site content.
 */
export const syntheticVerifiedProfile: BusinessProfile = {
  name: 'FireWings Tarija (Test Fixture)',
  displayCity: 'Tarija, Bolivia',
  timezone: 'America/La_Paz',
  sector: {
    value: 'food',
    status: 'verified',
    sourceIds: ['owner-confirmation-fixture'],
    checkedAt: '2026-11-30',
  },
  location: {
    value: 'Tarija, Bolivia',
    status: 'verified',
    sourceIds: ['owner-confirmation-fixture'],
    checkedAt: '2026-11-30',
  },
  address: {
    value: 'Zona Central, Calle Ejemplo 123',
    status: 'verified',
    sourceIds: ['owner-confirmation-fixture'],
    checkedAt: '2026-11-30',
  },
  whatsapp: {
    value: '+591 700-12345',
    status: 'verified',
    sourceIds: ['owner-confirmation-fixture'],
    checkedAt: '2026-11-30',
  },
  whatsappPrefillText: {
    value: 'Hola FireWings, quisiera consultar por las alitas disponibles.',
    status: 'verified',
    sourceIds: ['owner-confirmation-fixture'],
    checkedAt: '2026-11-30',
  },
  instagram: {
    value: 'https://www.instagram.com/firewingstarija_fixture',
    status: 'verified',
    sourceIds: ['owner-confirmation-fixture'],
    checkedAt: '2026-11-30',
  },
  facebook: {
    value: null,
    status: 'unverified',
    sourceIds: [],
    checkedAt: null,
  },
  deliveryPlatformUrl: {
    value: null,
    status: 'unverified',
    sourceIds: [],
    checkedAt: null,
  },
  hours: {
    value: ['Mar-Dom: 18:00 - 23:00'],
    status: 'verified',
    sourceIds: ['owner-confirmation-fixture'],
    checkedAt: '2026-11-30',
  },
  logoApproved: true,
  photographyApproved: true,
};

export const syntheticConflictProfile: BusinessProfile = {
  ...syntheticVerifiedProfile,
  whatsapp: {
    value: '+591 700-12345',
    status: 'conflict',
    sourceIds: ['source-a', 'source-b'],
    checkedAt: '2026-11-30',
  },
  logoApproved: false,
  photographyApproved: false,
};
