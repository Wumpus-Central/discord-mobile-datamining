// === Module 15963: CanonicalizeUnicodeLocaleId ===

// Module 15963 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}