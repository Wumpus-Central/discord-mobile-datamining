// _runtime/21071_stringToArray.js
import _mod21070 from "metro/21070__.js";
import unicodeToArray from "21072_unicodeToArray.js";
import asciiToArray from "21073_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21070(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
