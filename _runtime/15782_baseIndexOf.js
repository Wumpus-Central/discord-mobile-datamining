// _runtime/15782_baseIndexOf.js
import baseFindIndex from "05531_baseFindIndex.js";
import strictIndexOf from "15783_strictIndexOf.js";
import baseIsNaN from "15784_baseIsNaN.js";

export default function baseIndexOf(arg0, arg1, arg2) {
  if (arg1 == arg1) {
    let tmp3Result = strictIndexOf(arg0, arg1, arg2);
  } else {
    tmp3Result = baseFindIndex(arg0, baseIsNaN, arg2);
  }
  return tmp3Result;
}
