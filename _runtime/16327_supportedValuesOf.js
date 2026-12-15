// _runtime/16327_supportedValuesOf.js
import _mod16328 from "metro/16328__.js";
import collations from "16330_collations.js";
import _mod16332 from "metro/16332__.js";
import _mod16334 from "metro/16334__.js";
import _mod16336 from "metro/16336__.js";
import _mod16338 from "metro/16338__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16328.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16332.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16334.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16336.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16338.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
