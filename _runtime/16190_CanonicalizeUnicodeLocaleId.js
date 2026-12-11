// === Module 16190: CanonicalizeUnicodeLocaleId ===

// Module 16190 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}