// _runtime/16082_CanonicalizeLocaleList.js

export function CanonicalizeLocaleList(items) {
  return Intl.getCanonicalLocales(items);
}
