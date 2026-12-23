// _runtime/21205_stringToArray.js
import _mod21204 from "metro/21204__.js";
import unicodeToArray from "21206_unicodeToArray.js";
import asciiToArray from "21207_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod21204(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
