// _runtime/16340_supportedValuesOf.js
import _mod16341 from "metro/16341__.js";
import collations from "16343_collations.js";
import _mod16345 from "metro/16345__.js";
import _mod16347 from "metro/16347__.js";
import _mod16349 from "metro/16349__.js";
import _mod16351 from "metro/16351__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16341.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16345.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16347.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16349.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16351.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
