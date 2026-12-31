// _runtime/16848_supportedValuesOf.js
import _mod16849 from "metro/16849__.js";
import collations from "16851_collations.js";
import _mod16853 from "metro/16853__.js";
import _mod16855 from "metro/16855__.js";
import _mod16857 from "metro/16857__.js";
import _mod16859 from "metro/16859__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16849.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16853.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16855.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16857.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16859.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
