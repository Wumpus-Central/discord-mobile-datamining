// === Module 16694: supportedValuesOf ===

// Module 16694 (supportedValuesOf)
import _mod16695 from "module_16695" /* 16695 */;
import collations from "collations" /* 16697 */;
import _mod16699 from "module_16699" /* 16699 */;
import _mod16701 from "module_16701" /* 16701 */;
import _mod16703 from "module_16703" /* 16703 */;
import _mod16705 from "module_16705" /* 16705 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16695.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16699.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16701.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16703.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16705.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}