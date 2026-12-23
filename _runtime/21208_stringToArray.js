// === Module 21208: stringToArray ===

// Module 21208 (stringToArray)
import _mod21207 from "module_21207" /* 21207 */;
import unicodeToArray from "unicodeToArray" /* 21209 */;
import asciiToArray from "asciiToArray" /* 21210 */;


export default function stringToArray(arg0) {
  if (_mod21207(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};