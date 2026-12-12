// === Module 20846: stringToArray ===

// Module 20846 (stringToArray)
import _mod20845 from "module_20845" /* 20845 */;
import unicodeToArray from "unicodeToArray" /* 20847 */;
import asciiToArray from "asciiToArray" /* 20848 */;


export default function stringToArray(arg0) {
  if (_mod20845(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};