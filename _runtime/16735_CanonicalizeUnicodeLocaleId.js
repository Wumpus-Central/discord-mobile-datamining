// === Module 16735: CanonicalizeUnicodeLocaleId ===

// Module 16735 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}