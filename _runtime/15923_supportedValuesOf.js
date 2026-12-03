// _runtime/15923_supportedValuesOf.js
import _mod15924 from "metro/15924__.js";
import collations from "15926_collations.js";
import _mod15928 from "metro/15928__.js";
import _mod15930 from "metro/15930__.js";
import _mod15932 from "metro/15932__.js";
import _mod15934 from "metro/15934__.js";

require = arg1;
const dependencyMap = arg6;

export function supportedValuesOf(collation, locale) {
  if ("calendar" === collation) {
    return _mod15924.getSupportedCalendars(locale);
  } else if ("collation" === collation) {
    return collations.getSupportedCollations(locale);
  } else if ("currency" === collation) {
    return _mod15928.getSupportedCurrencies(locale);
  } else if ("numberingSystem" === collation) {
    return _mod15930.getSupportedNumberingSystems(locale);
  } else if ("timeZone" === collation) {
    return _mod15932.getSupportedTimeZones(locale);
  } else if ("unit" === collation) {
    return _mod15934.getSupportedUnits(locale);
  } else {
    const _RangeError = RangeError;
    throw RangeError("Invalid key: " + collation);
  }
}
