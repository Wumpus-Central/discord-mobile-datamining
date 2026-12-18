// === Module 21117: stringToArray ===

// Module 21117 (stringToArray)
import _mod21116 from "module_21116" /* 21116 */;
import unicodeToArray from "unicodeToArray" /* 21118 */;
import asciiToArray from "asciiToArray" /* 21119 */;


export default function stringToArray(arg0) {
  if (_mod21116(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};