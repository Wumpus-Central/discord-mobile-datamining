// _runtime/21076_stringToArray.js
import _mod21075 from "metro/21075__.js";
import unicodeToArray from "21077_unicodeToArray.js";
import asciiToArray from "21078_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21075(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
