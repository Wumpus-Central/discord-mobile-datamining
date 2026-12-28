// === Module 16760: ? ===

// Module 16760
import _mod16732 from "module_16732" /* 16732 */;
import _mod16758 from "module_16758" /* 16758 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16732[arg0];
    let tmp8;
    if (_mod16758(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16732[arg0];
    if (tmp3) {
      tmp3 = _mod16732[arg0][arg1];
    }
  }
  return tmp3;
};