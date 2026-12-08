// _runtime/16132_supportedValuesOf.js
import _mod16133 from "metro/16133__.js";
import collations from "16135_collations.js";
import _mod16137 from "metro/16137__.js";
import _mod16139 from "metro/16139__.js";
import _mod16141 from "metro/16141__.js";
import _mod16143 from "metro/16143__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16133.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16137.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16139.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16141.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16143.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
