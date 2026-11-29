// === Module 15692: CanonicalizeUnicodeLocaleId ===

// Module 15692 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}