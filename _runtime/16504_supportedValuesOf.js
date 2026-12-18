// _runtime/16504_supportedValuesOf.js
import _mod16505 from "metro/16505__.js";
import collations from "16507_collations.js";
import _mod16509 from "metro/16509__.js";
import _mod16511 from "metro/16511__.js";
import _mod16513 from "metro/16513__.js";
import _mod16515 from "metro/16515__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16505.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16509.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16511.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16513.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16515.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
