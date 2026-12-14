// _runtime/20867_stringToArray.js
import _mod20866 from "metro/20866__.js";
import unicodeToArray from "20868_unicodeToArray.js";
import asciiToArray from "20869_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod20866(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
