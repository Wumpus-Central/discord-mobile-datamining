// === Module 16063: supportedValuesOf ===

// Module 16063 (supportedValuesOf)
import _mod16064 from "module_16064" /* 16064 */;
import collations from "collations" /* 16066 */;
import _mod16068 from "module_16068" /* 16068 */;
import _mod16070 from "module_16070" /* 16070 */;
import _mod16072 from "module_16072" /* 16072 */;
import _mod16074 from "module_16074" /* 16074 */;

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16064.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16068.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16070.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16072.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16074.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}