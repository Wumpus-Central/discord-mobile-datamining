// === Module 16219: CanonicalizeUnicodeLocaleId ===

// Module 16219 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}