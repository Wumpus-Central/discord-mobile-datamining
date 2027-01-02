// === Module 21304: stringToArray ===

// Module 21304 (stringToArray)
import _mod21303 from "module_21303" /* 21303 */;
import unicodeToArray from "unicodeToArray" /* 21305 */;
import asciiToArray from "asciiToArray" /* 21306 */;


export default function stringToArray(arg0) {
  if (_mod21303(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};