// _runtime/15721_supportedValuesOf.js
import _mod15722 from "metro/15722__.js";
import collations from "15724_collations.js";
import _mod15726 from "metro/15726__.js";
import _mod15728 from "metro/15728__.js";
import _mod15730 from "metro/15730__.js";
import _mod15732 from "metro/15732__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod15722.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod15726.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod15728.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod15730.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod15732.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
