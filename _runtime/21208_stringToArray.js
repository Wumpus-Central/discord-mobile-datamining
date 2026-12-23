// _runtime/21208_stringToArray.js
import _mod21207 from "metro/21207__.js";
import unicodeToArray from "21209_unicodeToArray.js";
import asciiToArray from "21210_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21207(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
