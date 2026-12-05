// === Module 16133: ? ===

// Module 16133
import _mod16131 from "module_16131" /* 16131 */;


export default (arg0, arg1) => {
  const tmp = _mod16131(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};