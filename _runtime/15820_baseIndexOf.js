// === Module 15820: baseIndexOf ===

// Module 15820 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5537 */;
import strictIndexOf from "strictIndexOf" /* 15821 */;
import baseIsNaN from "baseIsNaN" /* 15822 */;


export default function baseIndexOf(arg0, arg1, arg2) {
  if (arg1 == arg1) {
    let tmp3Result = strictIndexOf(arg0, arg1, arg2);
  } else {
    tmp3Result = baseFindIndex(arg0, baseIsNaN, arg2);
  }
  return tmp3Result;
};