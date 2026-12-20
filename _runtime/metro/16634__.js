// === Module 16634: ? ===

// Module 16634
import _mod16632 from "module_16632" /* 16632 */;


export default (arg0, arg1) => {
  const tmp = _mod16632(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};