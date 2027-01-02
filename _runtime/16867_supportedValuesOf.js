// _runtime/16867_supportedValuesOf.js
import _mod16868 from "metro/16868__.js";
import collations from "16870_collations.js";
import _mod16872 from "metro/16872__.js";
import _mod16874 from "metro/16874__.js";
import _mod16876 from "metro/16876__.js";
import _mod16878 from "metro/16878__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16868.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16872.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16874.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16876.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16878.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
