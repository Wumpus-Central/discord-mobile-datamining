// === Module 21230: stringToArray ===

// Module 21230 (stringToArray)
import _mod21229 from "module_21229" /* 21229 */;
import unicodeToArray from "unicodeToArray" /* 21231 */;
import asciiToArray from "asciiToArray" /* 21232 */;


export default function stringToArray(arg0) {
  if (_mod21229(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};