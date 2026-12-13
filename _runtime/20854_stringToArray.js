// === Module 20854: stringToArray ===

// Module 20854 (stringToArray)
import _mod20853 from "module_20853" /* 20853 */;
import unicodeToArray from "unicodeToArray" /* 20855 */;
import asciiToArray from "asciiToArray" /* 20856 */;


export default function stringToArray(arg0) {
  if (_mod20853(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};