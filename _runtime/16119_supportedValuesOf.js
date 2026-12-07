// _runtime/16119_supportedValuesOf.js
import _mod16120 from "metro/16120__.js";
import collations from "16122_collations.js";
import _mod16124 from "metro/16124__.js";
import _mod16126 from "metro/16126__.js";
import _mod16128 from "metro/16128__.js";
import _mod16130 from "metro/16130__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16120.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16124.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16126.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16128.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16130.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
