// _runtime/16247_supportedValuesOf.js
import _mod16248 from "metro/16248__.js";
import collations from "16250_collations.js";
import _mod16252 from "metro/16252__.js";
import _mod16254 from "metro/16254__.js";
import _mod16256 from "metro/16256__.js";
import _mod16258 from "metro/16258__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16248.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16252.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16254.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16256.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16258.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
