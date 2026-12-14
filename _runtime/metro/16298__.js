// === Module 16298: ? ===

// Module 16298
import _mod16270 from "module_16270" /* 16270 */;
import _mod16296 from "module_16296" /* 16296 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16270[arg0];
    let tmp8;
    if (_mod16296(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16270[arg0];
    if (tmp3) {
      tmp3 = _mod16270[arg0][arg1];
    }
  }
  return tmp3;
};