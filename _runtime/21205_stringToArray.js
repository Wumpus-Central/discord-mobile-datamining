// === Module 21205: stringToArray ===

// Module 21205 (stringToArray)
import _mod21204 from "module_21204" /* 21204 */;
import unicodeToArray from "unicodeToArray" /* 21206 */;
import asciiToArray from "asciiToArray" /* 21207 */;


export default function stringToArray(arg0) {
  if (_mod21204(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};