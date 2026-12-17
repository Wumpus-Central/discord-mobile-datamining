// === Module 16352: CanonicalizeUnicodeLocaleId ===

// Module 16352 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}