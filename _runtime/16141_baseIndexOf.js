// === Module 16141: baseIndexOf ===

// Module 16141 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5613 */;
import strictIndexOf from "strictIndexOf" /* 16142 */;
import baseIsNaN from "baseIsNaN" /* 16143 */;


export default function baseIndexOf(arg0, arg1, arg2) {
  if (arg1 == arg1) {
    let tmp3Result = strictIndexOf(arg0, arg1, arg2);
  } else {
    tmp3Result = baseFindIndex(arg0, baseIsNaN, arg2);
  }
  return tmp3Result;
};