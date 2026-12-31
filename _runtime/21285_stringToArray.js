// === Module 21285: stringToArray ===

// Module 21285 (stringToArray)
import _mod21284 from "module_21284" /* 21284 */;
import unicodeToArray from "unicodeToArray" /* 21286 */;
import asciiToArray from "asciiToArray" /* 21287 */;


export default function stringToArray(arg0) {
  if (_mod21284(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};