// === Module 16172: CanonicalizeUnicodeLocaleId ===

// Module 16172 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}