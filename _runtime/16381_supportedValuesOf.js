// _runtime/16381_supportedValuesOf.js
import _mod16382 from "metro/16382__.js";
import collations from "16384_collations.js";
import _mod16386 from "metro/16386__.js";
import _mod16388 from "metro/16388__.js";
import _mod16390 from "metro/16390__.js";
import _mod16392 from "metro/16392__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16382.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16386.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16388.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16390.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16392.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
