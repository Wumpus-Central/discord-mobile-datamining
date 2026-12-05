// === Module 16034: CanonicalizeUnicodeLocaleId ===

// Module 16034 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}