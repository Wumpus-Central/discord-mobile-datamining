// === Module 21278: stringToArray ===

// Module 21278 (stringToArray)
import _mod21277 from "module_21277" /* 21277 */;
import unicodeToArray from "unicodeToArray" /* 21279 */;
import asciiToArray from "asciiToArray" /* 21280 */;


export default function stringToArray(arg0) {
  if (_mod21277(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};