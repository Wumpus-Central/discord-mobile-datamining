// _runtime/16250_CanonicalizeLocaleList.js

export function CanonicalizeLocaleList(items) {
  return Intl.getCanonicalLocales(items);
}
