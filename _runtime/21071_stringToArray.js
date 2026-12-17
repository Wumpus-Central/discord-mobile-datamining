// === Module 21071: stringToArray ===

// Module 21071 (stringToArray)
import _mod21070 from "module_21070" /* 21070 */;
import unicodeToArray from "unicodeToArray" /* 21072 */;
import asciiToArray from "asciiToArray" /* 21073 */;


export default function stringToArray(arg0) {
  if (_mod21070(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};