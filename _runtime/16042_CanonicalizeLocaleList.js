// === Module 16042: CanonicalizeLocaleList ===

// Module 16042 (CanonicalizeLocaleList)

export function CanonicalizeLocaleList(items) {
  return Intl.getCanonicalLocales(items);
}