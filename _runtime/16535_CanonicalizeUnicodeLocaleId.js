// === Module 16535: CanonicalizeUnicodeLocaleId ===

// Module 16535 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}