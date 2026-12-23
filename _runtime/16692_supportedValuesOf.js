// === Module 16692: supportedValuesOf ===

// Module 16692 (supportedValuesOf)
import _mod16693 from "module_16693" /* 16693 */;
import collations from "collations" /* 16695 */;
import _mod16697 from "module_16697" /* 16697 */;
import _mod16699 from "module_16699" /* 16699 */;
import _mod16701 from "module_16701" /* 16701 */;
import _mod16703 from "module_16703" /* 16703 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16693.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16697.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16699.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16701.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16703.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}