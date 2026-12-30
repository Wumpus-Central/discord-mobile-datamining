// === Module 16798: CanonicalizeUnicodeLocaleId ===

// Module 16798 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}