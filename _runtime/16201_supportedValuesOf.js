// === Module 16201: supportedValuesOf ===

// Module 16201 (supportedValuesOf)
import _mod16202 from "module_16202" /* 16202 */;
import collations from "collations" /* 16204 */;
import _mod16206 from "module_16206" /* 16206 */;
import _mod16208 from "module_16208" /* 16208 */;
import _mod16210 from "module_16210" /* 16210 */;
import _mod16212 from "module_16212" /* 16212 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16202.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16206.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16208.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16210.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16212.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}