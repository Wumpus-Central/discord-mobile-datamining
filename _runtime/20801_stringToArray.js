// _runtime/20801_stringToArray.js
import _mod20800 from "metro/20800__.js";
import unicodeToArray from "20802_unicodeToArray.js";
import asciiToArray from "20803_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod20800(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
