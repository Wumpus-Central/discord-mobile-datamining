// _runtime/16561_supportedValuesOf.js
import _mod16562 from "metro/16562__.js";
import collations from "16564_collations.js";
import _mod16566 from "metro/16566__.js";
import _mod16568 from "metro/16568__.js";
import _mod16570 from "metro/16570__.js";
import _mod16572 from "metro/16572__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod16562.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod16566.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod16568.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod16570.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod16572.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
