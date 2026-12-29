// _runtime/21252_stringToArray.js
import _mod21251 from "metro/21251__.js";
import unicodeToArray from "21253_unicodeToArray.js";
import asciiToArray from "21254_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21251(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
