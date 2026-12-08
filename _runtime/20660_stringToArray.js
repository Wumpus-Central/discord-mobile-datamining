// _runtime/20660_stringToArray.js
import _mod20659 from "metro/20659__.js";
import unicodeToArray from "20661_unicodeToArray.js";
import asciiToArray from "20662_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod20659(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
