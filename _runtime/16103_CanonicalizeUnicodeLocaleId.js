// === Module 16103: CanonicalizeUnicodeLocaleId ===

// Module 16103 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}