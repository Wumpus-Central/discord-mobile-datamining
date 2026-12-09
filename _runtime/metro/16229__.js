// === Module 16229: ? ===

// Module 16229
import _mod16227 from "module_16227" /* 16227 */;


export default (arg0, arg1) => {
  const tmp = _mod16227(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};