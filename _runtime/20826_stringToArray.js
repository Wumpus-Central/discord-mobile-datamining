// _runtime/20826_stringToArray.js
import _mod20825 from "metro/20825__.js";
import unicodeToArray from "20827_unicodeToArray.js";
import asciiToArray from "20828_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod20825(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
