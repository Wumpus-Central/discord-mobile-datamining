// === Module 16298: CanonicalizeUnicodeLocaleId ===

// Module 16298 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}