// === Module 20867: stringToArray ===

// Module 20867 (stringToArray)
import _mod20866 from "module_20866" /* 20866 */;
import unicodeToArray from "unicodeToArray" /* 20868 */;
import asciiToArray from "asciiToArray" /* 20869 */;


export default function stringToArray(arg0) {
  if (_mod20866(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
};