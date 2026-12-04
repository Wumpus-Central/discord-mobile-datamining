// === Module 16062: ? ===

// Module 16062
import _mod16060 from "module_16060" /* 16060 */;


export default (arg0, arg1) => {
  const tmp = _mod16060(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};