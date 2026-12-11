// === Module 20770: stringToArray ===

// Module 20770 (stringToArray)
import _mod20769 from "module_20769" /* 20769 */;
import unicodeToArray from "unicodeToArray" /* 20771 */;
import asciiToArray from "asciiToArray" /* 20772 */;


export default function stringToArray(arg0) {
  if (_mod20769(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};