// === Module 16874: ? ===

// Module 16874
import _mod16846 from "module_16846" /* 16846 */;
import _mod16872 from "module_16872" /* 16872 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16846[arg0];
    let tmp8;
    if (_mod16872(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16846[arg0];
    if (tmp3) {
      tmp3 = _mod16846[arg0][arg1];
    }
  }
  return tmp3;
};