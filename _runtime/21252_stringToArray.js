// === Module 21252: stringToArray ===

// Module 21252 (stringToArray)
import _mod21251 from "module_21251" /* 21251 */;
import unicodeToArray from "unicodeToArray" /* 21253 */;
import asciiToArray from "asciiToArray" /* 21254 */;


export default function stringToArray(arg0) {
  if (_mod21251(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};