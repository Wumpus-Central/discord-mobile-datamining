// === Module 20994: stringToArray ===

// Module 20994 (stringToArray)
import _mod20993 from "module_20993" /* 20993 */;
import unicodeToArray from "unicodeToArray" /* 20995 */;
import asciiToArray from "asciiToArray" /* 20996 */;


export default function stringToArray(arg0) {
  if (_mod20993(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};