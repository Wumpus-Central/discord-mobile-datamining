// _runtime/20595_stringToArray.js
import _mod20594 from "metro/20594__.js";
import unicodeToArray from "20596_unicodeToArray.js";
import asciiToArray from "20597_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod20594(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
