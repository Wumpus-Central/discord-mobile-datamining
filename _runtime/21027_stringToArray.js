// === Module 21027: stringToArray ===

// Module 21027 (stringToArray)
import _mod21026 from "module_21026" /* 21026 */;
import unicodeToArray from "unicodeToArray" /* 21028 */;
import asciiToArray from "asciiToArray" /* 21029 */;


export default function stringToArray(arg0) {
  if (_mod21026(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};