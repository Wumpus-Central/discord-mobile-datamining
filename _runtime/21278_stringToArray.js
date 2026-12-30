// _runtime/21278_stringToArray.js
import _mod21277 from "metro/21277__.js";
import unicodeToArray from "21279_unicodeToArray.js";
import asciiToArray from "21280_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21277(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
