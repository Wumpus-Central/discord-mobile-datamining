// === Module 16764: supportedValuesOf ===

// Module 16764 (supportedValuesOf)
import _mod16765 from "module_16765" /* 16765 */;
import collations from "collations" /* 16767 */;
import _mod16769 from "module_16769" /* 16769 */;
import _mod16771 from "module_16771" /* 16771 */;
import _mod16773 from "module_16773" /* 16773 */;
import _mod16775 from "module_16775" /* 16775 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16765.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16769.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16771.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16773.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16775.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}