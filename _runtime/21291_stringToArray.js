// === Module 21291: stringToArray ===

// Module 21291 (stringToArray)
import _mod21290 from "module_21290" /* 21290 */;
import unicodeToArray from "unicodeToArray" /* 21292 */;
import asciiToArray from "asciiToArray" /* 21293 */;


export default function stringToArray(arg0) {
  if (_mod21290(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};