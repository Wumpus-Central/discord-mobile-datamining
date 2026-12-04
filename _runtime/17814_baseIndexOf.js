// === Module 17814: baseIndexOf ===

// Module 17814 (baseIndexOf)
import baseFindIndex from "baseFindIndex" /* 5441 */;
import strictIndexOf from "strictIndexOf" /* 17815 */;
import baseIsNaN from "baseIsNaN" /* 17816 */;


export default function baseIndexOf(arg0, arg1, arg2) {
  if (arg1 == arg1) {
    let tmp3Result = strictIndexOf(arg0, arg1, arg2);
  } else {
    tmp3Result = baseFindIndex(arg0, baseIsNaN, arg2);
  }
  return tmp3Result;
};