// === Module 16202: ? ===

// Module 16202
import _mod16200 from "module_16200" /* 16200 */;


export default (arg0, arg1) => {
  const tmp = _mod16200(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};