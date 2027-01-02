// === Module 16867: supportedValuesOf ===

// Module 16867 (supportedValuesOf)
import _mod16868 from "module_16868" /* 16868 */;
import collations from "collations" /* 16870 */;
import _mod16872 from "module_16872" /* 16872 */;
import _mod16874 from "module_16874" /* 16874 */;
import _mod16876 from "module_16876" /* 16876 */;
import _mod16878 from "module_16878" /* 16878 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16868.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16872.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16874.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16876.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16878.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}