// === Module 16753: ? ===

// Module 16753
import _mod16736 from "module_16736" /* 16736 */;
import _mod16754 from "module_16754" /* 16754 */;


export default (arg0, arg1, arg2) => {
  const arr = _mod16754(arg1);
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp3 = arr[num];
    let tmp6 = _mod16736(arg0, tmp3);
    if (!tmp6) {
      let tmp8 = arg2;
      if (arg2) {
        tmp8 = _mod16736(arg2, tmp3);
      }
      tmp6 = tmp8;
    }
    if (!tmp6) {
      let tmpResult = tmp(arg0, tmp3, tmp2(arg1, tmp3));
    }
  }
};