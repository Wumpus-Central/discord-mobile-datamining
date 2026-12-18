// _runtime/21117_stringToArray.js
import _mod21116 from "metro/21116__.js";
import unicodeToArray from "21118_unicodeToArray.js";
import asciiToArray from "21119_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21116(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
