// _runtime/15868_supportedValuesOf.js
import _mod15869 from "metro/15869__.js";
import collations from "15871_collations.js";
import _mod15873 from "metro/15873__.js";
import _mod15875 from "metro/15875__.js";
import _mod15877 from "metro/15877__.js";
import _mod15879 from "metro/15879__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod15869.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod15873.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod15875.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod15877.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod15879.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
