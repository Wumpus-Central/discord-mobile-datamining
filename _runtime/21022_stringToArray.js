// _runtime/21022_stringToArray.js
import _mod21021 from "metro/21021__.js";
import unicodeToArray from "21023_unicodeToArray.js";
import asciiToArray from "21024_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21021(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
