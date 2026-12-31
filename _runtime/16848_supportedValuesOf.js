// === Module 16848: supportedValuesOf ===

// Module 16848 (supportedValuesOf)
import _mod16849 from "module_16849" /* 16849 */;
import collations from "collations" /* 16851 */;
import _mod16853 from "module_16853" /* 16853 */;
import _mod16855 from "module_16855" /* 16855 */;
import _mod16857 from "module_16857" /* 16857 */;
import _mod16859 from "module_16859" /* 16859 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16849.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16853.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16855.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16857.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16859.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}