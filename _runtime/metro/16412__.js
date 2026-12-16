// === Module 16412: ? ===

// Module 16412
import _mod16410 from "module_16410" /* 16410 */;


export default (arg0, arg1) => {
  const tmp = _mod16410(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};