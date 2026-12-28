// _runtime/21230_stringToArray.js
import _mod21229 from "metro/21229__.js";
import unicodeToArray from "21231_unicodeToArray.js";
import asciiToArray from "21232_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21229(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
