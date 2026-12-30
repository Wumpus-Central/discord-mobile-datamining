// === Module 16897: ? ===

// Module 16897
import _mod16895 from "module_16895" /* 16895 */;


export default (arg0, arg1) => {
  const tmp = _mod16895(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};