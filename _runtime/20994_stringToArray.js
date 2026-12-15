// _runtime/20994_stringToArray.js
import _mod20993 from "metro/20993__.js";
import unicodeToArray from "20995_unicodeToArray.js";
import asciiToArray from "20996_asciiToArray.js";

export default function stringToArray(arg0) {
  if (_mod20993(arg0)) {
    let tmp3 = unicodeToArray(arg0);
  } else {
    tmp3 = asciiToArray(arg0);
  }
  return tmp3;
}
