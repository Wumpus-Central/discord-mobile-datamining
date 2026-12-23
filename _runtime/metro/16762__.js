// === Module 16762: ? ===

// Module 16762
import _mod16760 from "module_16760" /* 16760 */;


export default (arg0, arg1) => {
  const tmp = _mod16760(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};