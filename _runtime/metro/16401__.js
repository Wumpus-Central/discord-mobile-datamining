// === Module 16401: ? ===

// Module 16401
import _mod16384 from "module_16384" /* 16384 */;
import _mod16402 from "module_16402" /* 16402 */;


export default (arg0, arg1, arg2) => {
  const arr = _mod16402(arg1);
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp3 = arr[num];
    let tmp6 = _mod16384(arg0, tmp3);
    if (!tmp6) {
      let tmp8 = arg2;
      if (arg2) {
        tmp8 = _mod16384(arg2, tmp3);
      }
      tmp6 = tmp8;
    }
    if (!tmp6) {
      let tmpResult = tmp(arg0, tmp3, tmp2(arg1, tmp3));
    }
  }
};