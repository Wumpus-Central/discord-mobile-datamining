// === Module 16631: ? ===

// Module 16631
import _mod16629 from "module_16629" /* 16629 */;


export default (arg0, arg1) => {
  const tmp = _mod16629(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};