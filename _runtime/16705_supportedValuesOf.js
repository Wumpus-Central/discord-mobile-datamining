// === Module 16705: supportedValuesOf ===

// Module 16705 (supportedValuesOf)
import _mod16706 from "module_16706" /* 16706 */;
import collations from "collations" /* 16708 */;
import _mod16710 from "module_16710" /* 16710 */;
import _mod16712 from "module_16712" /* 16712 */;
import _mod16714 from "module_16714" /* 16714 */;
import _mod16716 from "module_16716" /* 16716 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16706.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16710.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16712.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16714.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16716.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}