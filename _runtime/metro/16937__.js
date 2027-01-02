// === Module 16937: ? ===

// Module 16937
import _mod16935 from "module_16935" /* 16935 */;


export default (arg0, arg1) => {
  const tmp = _mod16935(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};