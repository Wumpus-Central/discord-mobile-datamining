// _runtime/20833_stringToArray.js
import _mod20832 from "metro/20832__.js";
import unicodeToArray from "20834_unicodeToArray.js";
import asciiToArray from "20835_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod20832(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
