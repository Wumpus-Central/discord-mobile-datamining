// _runtime/20597_stringToArray.js
import _mod20596 from "metro/20596__.js";
import unicodeToArray from "20598_unicodeToArray.js";
import asciiToArray from "20599_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod20596(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
