// _runtime/16063_supportedValuesOf.js
import _mod16064 from "metro/16064__.js";
import collations from "16066_collations.js";
import _mod16068 from "metro/16068__.js";
import _mod16070 from "metro/16070__.js";
import _mod16072 from "metro/16072__.js";
import _mod16074 from "metro/16074__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16064.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16068.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16070.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16072.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16074.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
