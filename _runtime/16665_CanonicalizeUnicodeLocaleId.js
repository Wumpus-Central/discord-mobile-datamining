// === Module 16665: CanonicalizeUnicodeLocaleId ===

// Module 16665 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}