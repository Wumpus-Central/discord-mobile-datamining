// _runtime/05453_copySymbols.js
import stubArray from "00658_stubArray.js";
import copyObject from "05446_copyObject.js";

export default function copySymbols(arg0, arg1) {
  return copyObject(arg0, stubArray(arg0), arg1);
}
