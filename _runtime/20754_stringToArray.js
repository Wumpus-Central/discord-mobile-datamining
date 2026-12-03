// === Module 20754: stringToArray ===

// Module 20754 (stringToArray)
import _mod20753 from "module_20753" /* 20753 */;
import unicodeToArray from "unicodeToArray" /* 20755 */;
import asciiToArray from "asciiToArray" /* 20756 */;


export default function stringToArray(arg0) {
  if (_mod20753(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};