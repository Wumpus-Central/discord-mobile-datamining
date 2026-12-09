// _runtime/16159_supportedValuesOf.js
import _mod16160 from "metro/16160__.js";
import collations from "16162_collations.js";
import _mod16164 from "metro/16164__.js";
import _mod16166 from "metro/16166__.js";
import _mod16168 from "metro/16168__.js";
import _mod16170 from "metro/16170__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16160.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16164.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16166.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16168.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16170.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
