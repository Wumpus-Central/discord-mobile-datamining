// === Module 21076: stringToArray ===

// Module 21076 (stringToArray)
import _mod21075 from "module_21075" /* 21075 */;
import unicodeToArray from "unicodeToArray" /* 21077 */;
import asciiToArray from "asciiToArray" /* 21078 */;


export default function stringToArray(arg0) {
  if (_mod21075(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};