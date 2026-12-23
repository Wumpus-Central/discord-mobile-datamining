// === Module 16663: CanonicalizeUnicodeLocaleId ===

// Module 16663 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}