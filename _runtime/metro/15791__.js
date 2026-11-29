// === Module 15791: ? ===

// Module 15791
import _mod15789 from "module_15789" /* 15789 */;


export default (arg0, arg1) => {
  const tmp = _mod15789(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};