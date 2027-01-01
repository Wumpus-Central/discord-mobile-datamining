// _runtime/21291_stringToArray.js
import _mod21290 from "metro/21290__.js";
import unicodeToArray from "21292_unicodeToArray.js";
import asciiToArray from "21293_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21290(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
