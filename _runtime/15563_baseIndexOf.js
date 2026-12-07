// === Module 15563: baseIndexOf ===

// Module 15563 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5409 */;
import strictIndexOf from "strictIndexOf" /* 15564 */;
import baseIsNaN from "baseIsNaN" /* 15565 */;


export default function baseIndexOf(arg0, arg1, arg2) {
  if (arg1 == arg1) {
    let tmp3Result = strictIndexOf(arg0, arg1, arg2);
  } else {
    tmp3Result = baseFindIndex(arg0, baseIsNaN, arg2);
  }
  return tmp3Result;
};