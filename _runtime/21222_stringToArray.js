// === Module 21222: stringToArray ===

// Module 21222 (stringToArray)
import _mod21221 from "module_21221" /* 21221 */;
import unicodeToArray from "unicodeToArray" /* 21223 */;
import asciiToArray from "asciiToArray" /* 21224 */;


export default function stringToArray(arg0) {
  if (_mod21221(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};