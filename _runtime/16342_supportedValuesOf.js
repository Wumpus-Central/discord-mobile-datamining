// _runtime/16342_supportedValuesOf.js
import _mod16343 from "metro/16343__.js";
import collations from "16345_collations.js";
import _mod16347 from "metro/16347__.js";
import _mod16349 from "metro/16349__.js";
import _mod16351 from "metro/16351__.js";
import _mod16353 from "metro/16353__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16343.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16347.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16349.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16351.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16353.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
