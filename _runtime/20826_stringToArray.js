// === Module 20826: stringToArray ===

// Module 20826 (stringToArray)
import _mod20825 from "module_20825" /* 20825 */;
import unicodeToArray from "unicodeToArray" /* 20827 */;
import asciiToArray from "asciiToArray" /* 20828 */;


export default function stringToArray(arg0) {
  if (_mod20825(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};