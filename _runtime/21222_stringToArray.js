// _runtime/21222_stringToArray.js
import _mod21221 from "metro/21221__.js";
import unicodeToArray from "21223_unicodeToArray.js";
import asciiToArray from "21224_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21221(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
