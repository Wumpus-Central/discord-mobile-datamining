// === Module 16713: supportedValuesOf ===

// Module 16713 (supportedValuesOf)
import _mod16714 from "module_16714" /* 16714 */;
import collations from "collations" /* 16716 */;
import _mod16718 from "module_16718" /* 16718 */;
import _mod16720 from "module_16720" /* 16720 */;
import _mod16722 from "module_16722" /* 16722 */;
import _mod16724 from "module_16724" /* 16724 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16714.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16718.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16720.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16722.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16724.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}