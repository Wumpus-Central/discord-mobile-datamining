// === Module 16819: CanonicalizeUnicodeLocaleId ===

// Module 16819 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}