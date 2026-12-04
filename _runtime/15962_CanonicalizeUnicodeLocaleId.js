// === Module 15962: CanonicalizeUnicodeLocaleId ===

// Module 15962 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}