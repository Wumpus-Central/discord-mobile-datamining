// === Module 20801: stringToArray ===

// Module 20801 (stringToArray)
import _mod20800 from "module_20800" /* 20800 */;
import unicodeToArray from "unicodeToArray" /* 20802 */;
import asciiToArray from "asciiToArray" /* 20803 */;


export default function stringToArray(arg0) {
  if (_mod20800(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};