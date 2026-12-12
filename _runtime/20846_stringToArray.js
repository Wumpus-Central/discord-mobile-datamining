// _runtime/20846_stringToArray.js
import _mod20845 from "metro/20845__.js";
import unicodeToArray from "20847_unicodeToArray.js";
import asciiToArray from "20848_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod20845(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
