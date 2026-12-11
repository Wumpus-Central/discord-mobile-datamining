// === Module 16266: ? ===

// Module 16266
import _mod16238 from "module_16238" /* 16238 */;
import _mod16264 from "module_16264" /* 16264 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16238[arg0];
    let tmp8;
    if (_mod16264(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16238[arg0];
    if (tmp3) {
      tmp3 = _mod16238[arg0][arg1];
    }
  }
  return tmp3;
};