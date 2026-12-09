// _runtime/20722_stringToArray.js
import _mod20721 from "metro/20721__.js";
import unicodeToArray from "20723_unicodeToArray.js";
import asciiToArray from "20724_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod20721(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
