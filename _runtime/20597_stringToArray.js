// === Module 20597: stringToArray ===

// Module 20597 (stringToArray)
import _mod20596 from "module_20596" /* 20596 */;
import unicodeToArray from "unicodeToArray" /* 20598 */;
import asciiToArray from "asciiToArray" /* 20599 */;


export default function stringToArray(arg0) {
  if (_mod20596(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};