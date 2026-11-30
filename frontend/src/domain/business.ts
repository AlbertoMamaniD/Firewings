export type EvidenceStatus = 'verified' | 'unverified' | 'conflict' | 'outdated';

export interface VerifiedField<T> {
  readonly value: T | null;
  readonly status: EvidenceStatus;
  readonly sourceIds: readonly string[];
  readonly checkedAt: string | null;
}

export type SiteMode = 'preview' | 'production';

export type BusinessSector = 'food' | 'fitness' | 'other';

export interface BusinessProfile {
  readonly name: string;
  readonly displayCity: string;
  readonly timezone: 'America/La_Paz';
  readonly slogan: VerifiedField<string>;
  readonly sector: VerifiedField<BusinessSector>;
  readonly location: VerifiedField<string>;
  readonly address: VerifiedField<string>;
  readonly mapsUrl: VerifiedField<string>;
  readonly whatsapp: VerifiedField<string>;
  readonly whatsappPrefillText: VerifiedField<string>;
  readonly instagram: VerifiedField<string>;
  readonly instagramReelsUrl: VerifiedField<string>;
  readonly facebook: VerifiedField<string>;
  readonly deliveryPlatformUrl: VerifiedField<string>;
  readonly hours: VerifiedField<readonly string[]>;
  readonly logoApproved: boolean;
  readonly photographyApproved: boolean;
}

export type OfferImageKey = 'wings' | 'lemon-pepper' | 'ten-wings' | 'combo';

export interface OfferItem {
  readonly id: string;
  readonly portionTag: string;
  readonly title: string;
  readonly summary: string;
  readonly components: readonly string[];
  readonly whatsappQuery: string;
  readonly priceBobCents: VerifiedField<number>;
  readonly imageKey: OfferImageKey;
  readonly imageAlt: string;
  readonly isConceptualImage: boolean;
}

export type FlavorImageKey =
  'clasicas' | 'lemon-pepper' | 'barbacoa' | 'lemon-pepper-picante' | 'barbacoa-picante';

export interface WingFlavor {
  readonly id: string;
  readonly name: string;
  readonly profile: string;
  readonly intensity: 'Suave' | 'Aromático' | 'Ahumado' | 'Picante medio' | 'Intenso';
  readonly imageKey: FlavorImageKey;
  readonly imageAlt: string;
}

export interface BrandPillar {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly note: string;
}

export interface LocalVideoItem {
  readonly id: string;
  readonly tag: string;
  readonly duration: string;
  readonly title: string;
  readonly caption: string;
  readonly src: string;
  readonly poster: string;
}

export interface SignatureFeature {
  readonly id: string;
  readonly icon: 'flame' | 'utensils' | 'map-pin' | 'message-circle';
  readonly title: string;
  readonly detail: string;
}

export interface FaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

export interface NavItem {
  readonly href: string;
  readonly label: string;
}
