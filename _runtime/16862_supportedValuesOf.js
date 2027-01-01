// _runtime/16862_supportedValuesOf.js
import _mod16863 from "metro/16863__.js";
import collations from "16865_collations.js";
import _mod16867 from "metro/16867__.js";
import _mod16869 from "metro/16869__.js";
import _mod16871 from "metro/16871__.js";
import _mod16873 from "metro/16873__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16863.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16867.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16869.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16871.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16873.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
