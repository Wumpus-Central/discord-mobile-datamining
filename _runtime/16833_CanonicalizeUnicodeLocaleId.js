// === Module 16833: CanonicalizeUnicodeLocaleId ===

// Module 16833 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}