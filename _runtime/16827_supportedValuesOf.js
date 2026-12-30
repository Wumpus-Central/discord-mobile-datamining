// _runtime/16827_supportedValuesOf.js
import _mod16828 from "metro/16828__.js";
import collations from "16830_collations.js";
import _mod16832 from "metro/16832__.js";
import _mod16834 from "metro/16834__.js";
import _mod16836 from "metro/16836__.js";
import _mod16838 from "metro/16838__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16828.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16832.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16834.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16836.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16838.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
