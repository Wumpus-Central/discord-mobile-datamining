// === Module 20384: stringToArray ===

// Module 20384 (stringToArray)
import _mod20383 from "module_20383" /* 20383 */;
import unicodeToArray from "unicodeToArray" /* 20385 */;
import asciiToArray from "asciiToArray" /* 20386 */;


export default function stringToArray(arg0) {
  if (_mod20383(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};