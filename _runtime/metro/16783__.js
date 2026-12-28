// === Module 16783: ? ===

// Module 16783
import _mod16781 from "module_16781" /* 16781 */;


export default (arg0, arg1) => {
  const tmp = _mod16781(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};