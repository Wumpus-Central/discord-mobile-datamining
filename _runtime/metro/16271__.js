// === Module 16271: ? ===

// Module 16271
import _mod16269 from "module_16269" /* 16269 */;


export default (arg0, arg1) => {
  const tmp = _mod16269(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};