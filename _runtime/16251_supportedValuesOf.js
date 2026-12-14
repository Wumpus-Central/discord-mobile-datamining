// _runtime/16251_supportedValuesOf.js
import _mod16252 from "metro/16252__.js";
import collations from "16254_collations.js";
import _mod16256 from "metro/16256__.js";
import _mod16258 from "metro/16258__.js";
import _mod16260 from "metro/16260__.js";
import _mod16262 from "metro/16262__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16252.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16256.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16258.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16260.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16262.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
