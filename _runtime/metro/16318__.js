// === Module 16318: ? ===

// Module 16318
import _mod16316 from "module_16316" /* 16316 */;


export default (arg0, arg1) => {
  const tmp = _mod16316(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};