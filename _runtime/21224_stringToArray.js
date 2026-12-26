// _runtime/21224_stringToArray.js
import _mod21223 from "metro/21223__.js";
import unicodeToArray from "21225_unicodeToArray.js";
import asciiToArray from "21226_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21223(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
