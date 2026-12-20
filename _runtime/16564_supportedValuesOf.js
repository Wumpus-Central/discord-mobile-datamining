// _runtime/16564_supportedValuesOf.js
import _mod16565 from "metro/16565__.js";
import collations from "16567_collations.js";
import _mod16569 from "metro/16569__.js";
import _mod16571 from "metro/16571__.js";
import _mod16573 from "metro/16573__.js";
import _mod16575 from "metro/16575__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16565.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16569.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16571.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16573.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16575.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
