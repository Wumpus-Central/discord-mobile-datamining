// === Module 16197: arrayIncludes ===

// Module 16197 (arrayIncludes)
import baseIndexOf from "baseIndexOf" /* 16198 */;


export default function arrayIncludes(arg0, arg1) {
  let num = 0;
  if (null != arg0) {
    num = arg0.length;
  }
  let tmp = num;
  if (tmp) {
    tmp = baseIndexOf(arg0, arg1, 0) > -1;
  }
  return tmp;
};