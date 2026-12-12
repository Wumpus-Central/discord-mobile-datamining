// === Module 15687: baseIndexOf ===

// Module 15687 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5462 */;
import strictIndexOf from "strictIndexOf" /* 15688 */;
import baseIsNaN from "baseIsNaN" /* 15689 */;


export default function baseIndexOf(arg0, arg1, arg2) {
  if (arg1 == arg1) {
    let tmp3Result = strictIndexOf(arg0, arg1, arg2);
  } else {
    tmp3Result = baseFindIndex(arg0, baseIsNaN, arg2);
  }
  return tmp3Result;
};