// === Module 21223: stringToArray ===

// Module 21223 (stringToArray)
import _mod21222 from "module_21222" /* 21222 */;
import unicodeToArray from "unicodeToArray" /* 21224 */;
import asciiToArray from "asciiToArray" /* 21225 */;


export default function stringToArray(arg0) {
  if (_mod21222(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};