// === Module 16130: CanonicalizeUnicodeLocaleId ===

// Module 16130 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}