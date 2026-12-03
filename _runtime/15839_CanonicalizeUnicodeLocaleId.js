// === Module 15839: CanonicalizeUnicodeLocaleId ===

// Module 15839 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}