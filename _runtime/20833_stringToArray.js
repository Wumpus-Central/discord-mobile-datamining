// === Module 20833: stringToArray ===

// Module 20833 (stringToArray)
import _mod20832 from "module_20832" /* 20832 */;
import unicodeToArray from "unicodeToArray" /* 20834 */;
import asciiToArray from "asciiToArray" /* 20835 */;


export default function stringToArray(arg0) {
  if (_mod20832(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};