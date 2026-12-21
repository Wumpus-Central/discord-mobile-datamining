// === Module 16540: CanonicalizeUnicodeLocaleId ===

// Module 16540 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}