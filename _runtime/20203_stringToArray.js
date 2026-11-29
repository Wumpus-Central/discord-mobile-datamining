// === Module 20203: stringToArray ===

// Module 20203 (stringToArray)
import _mod20202 from "module_20202" /* 20202 */;
import unicodeToArray from "unicodeToArray" /* 20204 */;
import asciiToArray from "asciiToArray" /* 20205 */;


export default function stringToArray(arg0) {
  if (_mod20202(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};