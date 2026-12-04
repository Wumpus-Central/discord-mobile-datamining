// _runtime/15991_supportedValuesOf.js
import _mod15992 from "metro/15992__.js";
import collations from "15994_collations.js";
import _mod15996 from "metro/15996__.js";
import _mod15998 from "metro/15998__.js";
import _mod16000 from "metro/16000__.js";
import _mod16002 from "metro/16002__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod15992.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod15996.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod15998.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16000.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16002.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
