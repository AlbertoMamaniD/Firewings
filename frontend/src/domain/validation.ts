import type { BusinessProfile, SiteMode, VerifiedField } from './business';

export interface ReleaseGateInput {
  readonly mode: SiteMode;
  readonly siteUrl: string | null;
  readonly ownerApproved: boolean;
  readonly profile: BusinessProfile;
}

export interface ReleaseGateResult {
  readonly valid: boolean;
  readonly errors: readonly string[];
  readonly warnings: readonly string[];
}

const DISALLOWED_PRODUCTION_HOSTS = new Set([
  'localhost',
  '127.0.0.1',
  '0.0.0.0',
  'example.com',
  'www.example.com',
]);

export function isVerified<T>(
  field: VerifiedField<T>,
): field is VerifiedField<T> & { readonly value: T; readonly status: 'verified' } {
  return field.status === 'verified' && field.value !== null;
}

export function isSafeHttpsUrl(rawUrl: string, allowedHosts?: readonly string[]): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return false;
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return false;
  }

  if (parsed.protocol !== 'https:') {
    return false;
  }

  if (parsed.username || parsed.password) {
    return false;
  }

  const host = parsed.hostname.toLowerCase();
  if (!host || !host.includes('.')) {
    return false;
  }

  if (allowedHosts && allowedHosts.length > 0) {
    const matchesHost = allowedHosts.some((allowed) => {
      const normalized = allowed.toLowerCase();
      return host === normalized || host.endsWith(`.${normalized}`);
    });
    if (!matchesHost) {
      return false;
    }
  }

  return true;
}

/**
 * Normalizes a Bolivian or international WhatsApp phone string to digits-only format for wa.me.
 * Accepts verified international numbers (10-15 digits) and validates Bolivian mobile format (591 + 6/7 + 7 digits).
 */
export function normalizeWhatsAppNumber(rawPhone: string): string | null {
  const digits = rawPhone.replace(/[\s\-()+.]/g, '');
  if (!/^\d{10,15}$/.test(digits)) {
    return null;
  }

  if (digits.startsWith('591')) {
    return /^591[67]\d{7}$/.test(digits) ? digits : null;
  }

  return digits;
}

/**
 * Formats integer centavos in BOB as "Bs 35" or "Bs 35,50".
 */
export function formatBobPrice(cents: number): string {
  if (!Number.isInteger(cents) || cents < 0) {
    throw new RangeError('BOB price must be a non-negative integer in centavos.');
  }

  const whole = Math.floor(cents / 100);
  const remainder = cents % 100;

  if (remainder === 0) {
    return `Bs ${whole}`;
  }

  return `Bs ${whole},${String(remainder).padStart(2, '0')}`;
}

export function validateReleaseGate(input: ReleaseGateInput): ReleaseGateResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const { mode, siteUrl, ownerApproved, profile } = input;

  if (!isVerified(profile.sector)) {
    warnings.push('El rubro comercial aun no cuenta con verificacion completa.');
  }

  if (!isVerified(profile.whatsapp)) {
    warnings.push('El numero oficial de WhatsApp esta pendiente de autorizacion del propietario.');
  } else if (!normalizeWhatsAppNumber(profile.whatsapp.value)) {
    errors.push('El numero de WhatsApp verificado no tiene formato internacional valido.');
  }

  if (!isVerified(profile.address)) {
    warnings.push('La direccion de atencion al publico esta pendiente de confirmacion.');
  }

  if (!isVerified(profile.hours)) {
    warnings.push('Los horarios vigentes (America/La_Paz) estan pendientes de confirmacion.');
  }

  if (!profile.logoApproved) {
    warnings.push('El logotipo oficial del cliente aun no fue entregado ni autorizado.');
  }

  if (!profile.photographyApproved) {
    warnings.push('Las fotografias actuales son conceptuales para preview.');
  }

  if (mode === 'production') {
    if (!ownerApproved) {
      errors.push(
        'Produccion bloqueada: falta aprobacion explicita del propietario (PUBLIC_OWNER_APPROVED=true).',
      );
    }

    if (!siteUrl || !isSafeHttpsUrl(siteUrl)) {
      errors.push('Produccion bloqueada: PUBLIC_SITE_URL debe ser una URL HTTPS autorizada.');
    } else {
      const hostname = new URL(siteUrl).hostname.toLowerCase();
      if (DISALLOWED_PRODUCTION_HOSTS.has(hostname)) {
        errors.push(`Produccion bloqueada: el dominio "${hostname}" no es valido para produccion.`);
      }
    }

    if (!isVerified(profile.sector)) {
      errors.push('Produccion bloqueada: el rubro comercial debe estar en estado verified.');
    }

    if (!isVerified(profile.location)) {
      errors.push('Produccion bloqueada: la ubicacion del negocio debe estar en estado verified.');
    }

    if (!isVerified(profile.whatsapp)) {
      errors.push(
        'Produccion bloqueada: el CTA principal de WhatsApp requiere un numero verified y autorizado.',
      );
    }

    if (!profile.logoApproved) {
      errors.push(
        'Produccion bloqueada: reemplazar el wordmark conceptual por el logotipo oficial.',
      );
    }

    if (!profile.photographyApproved) {
      errors.push(
        'Produccion bloqueada: reemplazar imagenes conceptuales por fotografia real autorizada.',
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
  };
}

export function assertReleaseGate(input: ReleaseGateInput): ReleaseGateResult {
  const result = validateReleaseGate(input);
  if (!result.valid) {
    throw new Error(
      `Release gate failed for mode "${input.mode}":\n- ${result.errors.join('\n- ')}`,
    );
  }
  return result;
}
