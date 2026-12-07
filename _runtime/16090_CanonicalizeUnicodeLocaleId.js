// === Module 16090: CanonicalizeUnicodeLocaleId ===

// Module 16090 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}