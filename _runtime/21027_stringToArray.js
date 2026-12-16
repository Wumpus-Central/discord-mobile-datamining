// _runtime/21027_stringToArray.js
import _mod21026 from "metro/21026__.js";
import unicodeToArray from "21028_unicodeToArray.js";
import asciiToArray from "21029_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21026(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
