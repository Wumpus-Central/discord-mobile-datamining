// === Module 16250: CanonicalizeLocaleList ===

// Module 16250 (CanonicalizeLocaleList)

export function CanonicalizeLocaleList(items) {
  return Intl.getCanonicalLocales(items);
}