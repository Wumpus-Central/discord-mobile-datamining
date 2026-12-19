// === Module 16532: CanonicalizeUnicodeLocaleId ===

// Module 16532 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}