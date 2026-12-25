// _runtime/16705_supportedValuesOf.js
import _mod16706 from "metro/16706__.js";
import collations from "16708_collations.js";
import _mod16710 from "metro/16710__.js";
import _mod16712 from "metro/16712__.js";
import _mod16714 from "metro/16714__.js";
import _mod16716 from "metro/16716__.js";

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
