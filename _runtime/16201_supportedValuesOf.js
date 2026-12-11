// _runtime/16201_supportedValuesOf.js
import _mod16202 from "metro/16202__.js";
import collations from "16204_collations.js";
import _mod16206 from "metro/16206__.js";
import _mod16208 from "metro/16208__.js";
import _mod16210 from "metro/16210__.js";
import _mod16212 from "metro/16212__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16202.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16206.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16208.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16210.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16212.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
