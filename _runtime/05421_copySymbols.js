// _runtime/05421_copySymbols.js
import stubArray from "00658_stubArray.js";
import copyObject from "05414_copyObject.js";

export default function copySymbols(arg0, arg1) {
  return copyObject(arg0, stubArray(arg0), arg1);
}
