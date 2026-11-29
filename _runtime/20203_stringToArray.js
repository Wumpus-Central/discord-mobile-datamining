// _runtime/20203_stringToArray.js
import _mod20202 from "metro/20202__.js";
import unicodeToArray from "20204_unicodeToArray.js";
import asciiToArray from "20205_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod20202(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
