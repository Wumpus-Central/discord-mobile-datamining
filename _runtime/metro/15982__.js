// === Module 15982: ? ===

// Module 15982
import _mod15965 from "module_15965" /* 15965 */;
import _mod15983 from "module_15983" /* 15983 */;


export default (arg0, arg1, arg2) => {
  const arr = _mod15983(arg1);
  for (let num = 0; num < arr.length; num = num + 1) {
    let tmp3 = arr[num];
    let tmp6 = _mod15965(arg0, tmp3);
    if (!tmp6) {
      let tmp8 = arg2;
      if (arg2) {
        tmp8 = _mod15965(arg2, tmp3);
      }
      tmp6 = tmp8;
    }
    if (!tmp6) {
      let tmpResult = tmp(arg0, tmp3, tmp2(arg1, tmp3));
    }
  }
};