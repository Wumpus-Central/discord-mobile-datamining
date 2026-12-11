// _runtime/16219_supportedValuesOf.js
import _mod16220 from "metro/16220__.js";
import collations from "16222_collations.js";
import _mod16224 from "metro/16224__.js";
import _mod16226 from "metro/16226__.js";
import _mod16228 from "metro/16228__.js";
import _mod16230 from "metro/16230__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16220.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16224.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16226.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16228.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16230.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
