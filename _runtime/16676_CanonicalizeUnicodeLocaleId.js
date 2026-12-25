// === Module 16676: CanonicalizeUnicodeLocaleId ===

// Module 16676 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}