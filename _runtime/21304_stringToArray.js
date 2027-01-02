// _runtime/21304_stringToArray.js
import _mod21303 from "metro/21303__.js";
import unicodeToArray from "21305_unicodeToArray.js";
import asciiToArray from "21306_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21303(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
