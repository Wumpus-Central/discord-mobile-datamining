// === Module 15993: ? ===

// Module 15993
import _mod15991 from "module_15991" /* 15991 */;


export default (arg0, arg1) => {
  const tmp = _mod15991(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};