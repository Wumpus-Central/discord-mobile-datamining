// _runtime/21223_stringToArray.js
import _mod21222 from "metro/21222__.js";
import unicodeToArray from "21224_unicodeToArray.js";
import asciiToArray from "21225_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21222(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
