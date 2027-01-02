// === Module 16838: CanonicalizeUnicodeLocaleId ===

// Module 16838 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}