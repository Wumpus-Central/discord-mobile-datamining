// === Module 16451: ? ===

// Module 16451
import _mod16449 from "module_16449" /* 16449 */;


export default (arg0, arg1) => {
  const tmp = _mod16449(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};