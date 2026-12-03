// === Module 15894: CanonicalizeUnicodeLocaleId ===

// Module 15894 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}