// _runtime/20770_stringToArray.js
import _mod20769 from "metro/20769__.js";
import unicodeToArray from "20771_unicodeToArray.js";
import asciiToArray from "20772_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod20769(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
