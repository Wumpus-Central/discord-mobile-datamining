// _runtime/16764_supportedValuesOf.js
import _mod16765 from "metro/16765__.js";
import collations from "16767_collations.js";
import _mod16769 from "metro/16769__.js";
import _mod16771 from "metro/16771__.js";
import _mod16773 from "metro/16773__.js";
import _mod16775 from "metro/16775__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16765.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16769.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16771.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16773.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16775.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
