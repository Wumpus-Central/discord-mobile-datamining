// _runtime/21078_stringToArray.js
import _mod21077 from "metro/21077__.js";
import unicodeToArray from "21079_unicodeToArray.js";
import asciiToArray from "21080_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21077(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
