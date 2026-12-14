// === Module 16222: CanonicalizeUnicodeLocaleId ===

// Module 16222 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}