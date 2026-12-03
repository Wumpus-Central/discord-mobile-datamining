// _runtime/20384_stringToArray.js
import _mod20383 from "metro/20383__.js";
import unicodeToArray from "20385_unicodeToArray.js";
import asciiToArray from "20386_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod20383(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
