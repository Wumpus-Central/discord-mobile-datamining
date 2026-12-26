// === Module 21224: stringToArray ===

// Module 21224 (stringToArray)
import _mod21223 from "module_21223" /* 21223 */;
import unicodeToArray from "unicodeToArray" /* 21225 */;
import asciiToArray from "asciiToArray" /* 21226 */;


export default function stringToArray(arg0) {
  if (_mod21223(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};