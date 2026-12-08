// === Module 20660: stringToArray ===

// Module 20660 (stringToArray)
import _mod20659 from "module_20659" /* 20659 */;
import unicodeToArray from "unicodeToArray" /* 20661 */;
import asciiToArray from "asciiToArray" /* 20662 */;


export default function stringToArray(arg0) {
  if (_mod20659(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};