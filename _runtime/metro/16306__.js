// === Module 16306: ? ===

// Module 16306
import _mod16289 from "module_16289" /* 16289 */;
import _mod16307 from "module_16307" /* 16307 */;


export default (arg0, arg1, arg2) => {
  const arr = _mod16307(arg1);
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp3 = arr[num];
    let tmp6 = _mod16289(arg0, tmp3);
    if (!tmp6) {
      let tmp8 = arg2;
      if (arg2) {
        tmp8 = _mod16289(arg2, tmp3);
      }
      tmp6 = tmp8;
    }
    if (!tmp6) {
      let tmpResult = tmp(arg0, tmp3, tmp2(arg1, tmp3));
    }
  }
};