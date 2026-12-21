// _runtime/16569_supportedValuesOf.js
import _mod16570 from "metro/16570__.js";
import collations from "16572_collations.js";
import _mod16574 from "metro/16574__.js";
import _mod16576 from "metro/16576__.js";
import _mod16578 from "metro/16578__.js";
import _mod16580 from "metro/16580__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16570.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16574.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16576.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16578.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16580.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
