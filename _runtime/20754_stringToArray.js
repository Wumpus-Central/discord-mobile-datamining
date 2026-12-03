// _runtime/20754_stringToArray.js
import _mod20753 from "metro/20753__.js";
import unicodeToArray from "20755_unicodeToArray.js";
import asciiToArray from "20756_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod20753(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
