// === Module 15576: baseIndexOf ===

// Module 15576 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5412 */;
import strictIndexOf from "strictIndexOf" /* 15577 */;
import baseIsNaN from "baseIsNaN" /* 15578 */;


export default function baseIndexOf(arg0, arg1, arg2) {
  if (arg1 == arg1) {
    let tmp3Result = strictIndexOf(arg0, arg1, arg2);
  } else {
    tmp3Result = baseFindIndex(arg0, baseIsNaN, arg2);
  }
  return tmp3Result;
};