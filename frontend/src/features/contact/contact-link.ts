import type { VerifiedField } from '@/domain/business';
import { isSafeHttpsUrl, isVerified, normalizeWhatsAppNumber } from '@/domain/validation';

const DEFAULT_WHATSAPP_PREFILL =
  'Hola Fire Wings Tarija, quiero consultar la carta del día y hacer un pedido.';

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
