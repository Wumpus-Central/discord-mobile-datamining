// _runtime/16694_supportedValuesOf.js
import _mod16695 from "metro/16695__.js";
import collations from "16697_collations.js";
import _mod16699 from "metro/16699__.js";
import _mod16701 from "metro/16701__.js";
import _mod16703 from "metro/16703__.js";
import _mod16705 from "metro/16705__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16695.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16699.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16701.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16703.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16705.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
