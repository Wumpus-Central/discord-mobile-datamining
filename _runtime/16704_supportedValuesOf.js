// _runtime/16704_supportedValuesOf.js
import _mod16705 from "metro/16705__.js";
import collations from "16707_collations.js";
import _mod16709 from "metro/16709__.js";
import _mod16711 from "metro/16711__.js";
import _mod16713 from "metro/16713__.js";
import _mod16715 from "metro/16715__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16705.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16709.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16711.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16713.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16715.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
