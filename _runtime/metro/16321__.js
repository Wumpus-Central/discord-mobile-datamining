// === Module 16321: ? ===

// Module 16321
import _mod16319 from "module_16319" /* 16319 */;


export default (arg0, arg1) => {
  const tmp = _mod16319(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};