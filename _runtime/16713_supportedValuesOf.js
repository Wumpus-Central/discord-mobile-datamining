// _runtime/16713_supportedValuesOf.js
import _mod16714 from "metro/16714__.js";
import collations from "16716_collations.js";
import _mod16718 from "metro/16718__.js";
import _mod16720 from "metro/16720__.js";
import _mod16722 from "metro/16722__.js";
import _mod16724 from "metro/16724__.js";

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
