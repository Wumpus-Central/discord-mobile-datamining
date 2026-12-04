// _runtime/15992_supportedValuesOf.js
import _mod15993 from "metro/15993__.js";
import collations from "15995_collations.js";
import _mod15997 from "metro/15997__.js";
import _mod15999 from "metro/15999__.js";
import _mod16001 from "metro/16001__.js";
import _mod16003 from "metro/16003__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod15993.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod15997.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod15999.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16001.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16003.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
