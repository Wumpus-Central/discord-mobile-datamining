// _runtime/05581_copySymbols.js
import stubArray from "00658_stubArray.js";
import copyObject from "05574_copyObject.js";

export default function copySymbols(arg0, arg1) {
  return copyObject(arg0, stubArray(arg0), arg1);
}
