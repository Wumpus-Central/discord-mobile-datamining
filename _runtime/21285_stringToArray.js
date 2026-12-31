// _runtime/21285_stringToArray.js
import _mod21284 from "metro/21284__.js";
import unicodeToArray from "21286_unicodeToArray.js";
import asciiToArray from "21287_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21284(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
