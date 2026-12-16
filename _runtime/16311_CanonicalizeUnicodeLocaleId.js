// === Module 16311: CanonicalizeUnicodeLocaleId ===

// Module 16311 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}