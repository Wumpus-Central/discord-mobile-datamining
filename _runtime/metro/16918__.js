// === Module 16918: ? ===

// Module 16918
import _mod16916 from "module_16916" /* 16916 */;


export default (arg0, arg1) => {
  const tmp = _mod16916(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};