// === Module 15938: ? ===

// Module 15938
import _mod15936 from "module_15936" /* 15936 */;


export default (arg0, arg1) => {
  const tmp = _mod15936(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};