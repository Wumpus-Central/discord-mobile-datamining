// === Module 16082: CanonicalizeLocaleList ===

// Module 16082 (CanonicalizeLocaleList)

export function CanonicalizeLocaleList(items) {
  return Intl.getCanonicalLocales(items);
}