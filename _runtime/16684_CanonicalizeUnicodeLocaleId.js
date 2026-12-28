// === Module 16684: CanonicalizeUnicodeLocaleId ===

// Module 16684 (CanonicalizeUnicodeLocaleId)

export function CanonicalizeUnicodeLocaleId(items) {
  return Intl.getCanonicalLocales(items)[0];
}