// === Module 16675: CanonicalizeUnicodeLocaleId ===

// Module 16675 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}