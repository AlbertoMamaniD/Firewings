import type { VerifiedField } from '@/domain/business';
import { isSafeHttpsUrl, isVerified, normalizeWhatsAppNumber } from '@/domain/validation';

const DEFAULT_WHATSAPP_PREFILL =
  'Hola Fire Wings Tarija, quiero consultar la carta del día y hacer un pedido.';

const INSTAGRAM_REEL_PATH_RE = /^\/reel\/([A-Za-z0-9_-]{5,32})\/?$/;

/**
 * Builds a verified wa.me URL only when the phone number has status === 'verified'
 * and passes international format validation.
 */
export function buildWhatsAppUrl(
  phoneField: VerifiedField<string>,
  prefillField?: VerifiedField<string>,
  overrideMessage?: string,
): string | null {
  if (!isVerified(phoneField)) {
    return null;
  }

  const normalized = normalizeWhatsAppNumber(phoneField.value);
  if (!normalized) {
    return null;
  }

  const trimmedOverride = overrideMessage?.trim();
  const message =
    trimmedOverride && trimmedOverride.length > 0
      ? trimmedOverride
      : prefillField && isVerified(prefillField) && prefillField.value.trim().length > 0
        ? prefillField.value.trim()
        : DEFAULT_WHATSAPP_PREFILL;

  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function buildVerifiedExternalUrl(
  urlField: VerifiedField<string>,
  allowedHosts: readonly string[],
): string | null {
  if (!isVerified(urlField)) {
    return null;
  }

  if (!isSafeHttpsUrl(urlField.value, allowedHosts)) {
    return null;
  }

  return urlField.value.trim();
}

/**
 * Converts a verified Instagram Reel URL into its canonical official /embed/ URL
 * without query tracking parameters or third-party SDK scripts.
 */
export function buildInstagramReelEmbedUrl(urlField: VerifiedField<string>): string | null {
  const verified = buildVerifiedExternalUrl(urlField, ['instagram.com']);
  if (!verified) {
    return null;
  }

  const parsed = new URL(verified);
  const match = INSTAGRAM_REEL_PATH_RE.exec(parsed.pathname);
  if (!match?.[1]) {
    return null;
  }

  return `https://www.instagram.com/reel/${match[1]}/embed/`;
}
