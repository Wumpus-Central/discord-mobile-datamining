// === Module 16764: ? ===

// Module 16764
import _mod16762 from "module_16762" /* 16762 */;


export default (arg0, arg1) => {
  const tmp = _mod16762(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};