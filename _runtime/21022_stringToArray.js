// === Module 21022: stringToArray ===

// Module 21022 (stringToArray)
import _mod21021 from "module_21021" /* 21021 */;
import unicodeToArray from "unicodeToArray" /* 21023 */;
import asciiToArray from "asciiToArray" /* 21024 */;


export default function stringToArray(arg0) {
  if (_mod21021(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};