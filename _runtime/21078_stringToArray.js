// === Module 21078: stringToArray ===

// Module 21078 (stringToArray)
import _mod21077 from "module_21077" /* 21077 */;
import unicodeToArray from "unicodeToArray" /* 21079 */;
import asciiToArray from "asciiToArray" /* 21080 */;


export default function stringToArray(arg0) {
  if (_mod21077(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};