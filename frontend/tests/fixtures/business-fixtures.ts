import type { BusinessProfile } from '@/domain/business';

/**
 * Synthetic fixtures exclusively for unit tests. Never imported into public site content.
 */
export const syntheticVerifiedProfile: BusinessProfile = {
  name: 'Fire Wings Tarija (Test Fixture)',
  displayCity: 'Tarija, Bolivia',
  timezone: 'America/La_Paz',
  slogan: {
    value: 'Alitas con sabor intenso',
    status: 'verified',
    sourceIds: ['owner-confirmation-fixture'],
    checkedAt: '2026-11-30',
  },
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
    value: "Green Plaza, Calle Bolívar entre O'Connor y Junín",
    status: 'verified',
    sourceIds: ['owner-confirmation-fixture'],
    checkedAt: '2026-11-30',
  },
  mapsUrl: {
    value: 'https://www.google.com/maps/search/?api=1&query=Green+Plaza+Tarija',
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
    value: 'Hola Fire Wings, quisiera consultar por las alitas disponibles.',
    status: 'verified',
    sourceIds: ['owner-confirmation-fixture'],
    checkedAt: '2026-11-30',
  },
  instagram: {
    value: 'https://www.instagram.com/firewingsbol',
    status: 'verified',
    sourceIds: ['owner-confirmation-fixture'],
    checkedAt: '2026-11-30',
  },
  instagramReelsUrl: {
    value: 'https://www.instagram.com/firewingsbol/reels/',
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
    value: ['17:30 a 22:30'],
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
