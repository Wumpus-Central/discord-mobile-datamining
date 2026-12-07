// === Module 16189: ? ===

// Module 16189
import _mod16187 from "module_16187" /* 16187 */;


export default (arg0, arg1) => {
  const tmp = _mod16187(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};