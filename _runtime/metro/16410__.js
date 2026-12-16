// === Module 16410: ? ===

// Module 16410
import _mod16408 from "module_16408" /* 16408 */;


export default (arg0, arg1) => {
  const tmp = _mod16408(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};