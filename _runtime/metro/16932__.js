// === Module 16932: ? ===

// Module 16932
import _mod16930 from "module_16930" /* 16930 */;


export default (arg0, arg1) => {
  const tmp = _mod16930(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};