// === Module 16862: supportedValuesOf ===

// Module 16862 (supportedValuesOf)
import _mod16863 from "module_16863" /* 16863 */;
import collations from "collations" /* 16865 */;
import _mod16867 from "module_16867" /* 16867 */;
import _mod16869 from "module_16869" /* 16869 */;
import _mod16871 from "module_16871" /* 16871 */;
import _mod16873 from "module_16873" /* 16873 */;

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