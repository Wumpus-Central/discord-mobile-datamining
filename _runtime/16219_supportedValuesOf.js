// === Module 16219: supportedValuesOf ===

// Module 16219 (supportedValuesOf)
import _mod16220 from "module_16220" /* 16220 */;
import collations from "collations" /* 16222 */;
import _mod16224 from "module_16224" /* 16224 */;
import _mod16226 from "module_16226" /* 16226 */;
import _mod16228 from "module_16228" /* 16228 */;
import _mod16230 from "module_16230" /* 16230 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16220.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16224.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16226.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16228.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16230.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}