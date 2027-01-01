// _runtime/16302_baseIndexOf.js
import baseFindIndex from "05614_baseFindIndex.js";
import strictIndexOf from "16303_strictIndexOf.js";
import baseIsNaN from "16304_baseIsNaN.js";

export default function baseIndexOf(arg0, arg1, arg2) {
  if (arg1 == arg1) {
    let tmp3Result = strictIndexOf(arg0, arg1, arg2);
  } else {
    tmp3Result = baseFindIndex(arg0, baseIsNaN, arg2);
  }
  return tmp3Result;
}
