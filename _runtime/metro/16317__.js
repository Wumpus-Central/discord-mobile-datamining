// === Module 16317: ? ===

// Module 16317
import _mod16315 from "module_16315" /* 16315 */;


export default (arg0, arg1) => {
  const tmp = _mod16315(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};