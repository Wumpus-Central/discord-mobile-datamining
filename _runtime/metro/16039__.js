// === Module 16039: ? ===

// Module 16039
import _mod16011 from "module_16011" /* 16011 */;
import _mod16037 from "module_16037" /* 16037 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16011[arg0];
    let tmp8;
    if (_mod16037(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16011[arg0];
    if (tmp3) {
      tmp3 = _mod16011[arg0][arg1];
    }
  }
  return tmp3;
};