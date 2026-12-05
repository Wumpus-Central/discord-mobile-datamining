// === Module 20595: stringToArray ===

// Module 20595 (stringToArray)
import _mod20594 from "module_20594" /* 20594 */;
import unicodeToArray from "unicodeToArray" /* 20596 */;
import asciiToArray from "asciiToArray" /* 20597 */;


export default function stringToArray(arg0) {
  if (_mod20594(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};