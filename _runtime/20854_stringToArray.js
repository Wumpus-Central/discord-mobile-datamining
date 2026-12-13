// _runtime/20854_stringToArray.js
import _mod20853 from "metro/20853__.js";
import unicodeToArray from "20855_unicodeToArray.js";
import asciiToArray from "20856_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod20853(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
