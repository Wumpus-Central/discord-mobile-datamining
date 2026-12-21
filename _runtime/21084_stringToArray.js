// _runtime/21084_stringToArray.js
import _mod21083 from "metro/21083__.js";
import unicodeToArray from "21085_unicodeToArray.js";
import asciiToArray from "21086_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21083(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
