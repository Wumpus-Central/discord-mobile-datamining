// _runtime/16248_supportedValuesOf.js
import _mod16249 from "metro/16249__.js";
import collations from "16251_collations.js";
import _mod16253 from "metro/16253__.js";
import _mod16255 from "metro/16255__.js";
import _mod16257 from "metro/16257__.js";
import _mod16259 from "metro/16259__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16249.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16253.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16255.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16257.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16259.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
