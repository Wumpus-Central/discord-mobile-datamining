// === Module 16475: CanonicalizeUnicodeLocaleId ===

// Module 16475 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}