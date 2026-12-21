// === Module 21084: stringToArray ===

// Module 21084 (stringToArray)
import _mod21083 from "module_21083" /* 21083 */;
import unicodeToArray from "unicodeToArray" /* 21085 */;
import asciiToArray from "asciiToArray" /* 21086 */;


export default function stringToArray(arg0) {
  if (_mod21083(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};