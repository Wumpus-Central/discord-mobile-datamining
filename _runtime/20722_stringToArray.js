// === Module 20722: stringToArray ===

// Module 20722 (stringToArray)
import _mod20721 from "module_20721" /* 20721 */;
import unicodeToArray from "unicodeToArray" /* 20723 */;
import asciiToArray from "asciiToArray" /* 20724 */;


export default function stringToArray(arg0) {
  if (_mod20721(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};