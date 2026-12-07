// _runtime/16042_CanonicalizeLocaleList.js

export function CanonicalizeLocaleList(items) {
  return Intl.getCanonicalLocales(items);
}
