// === Module 16218: CanonicalizeUnicodeLocaleId ===

// Module 16218 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}