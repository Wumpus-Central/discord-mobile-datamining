// === Module 16751: ? ===

// Module 16751
import _mod16723 from "module_16723" /* 16723 */;
import _mod16749 from "module_16749" /* 16749 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16723[arg0];
    let tmp8;
    if (_mod16749(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16723[arg0];
    if (tmp3) {
      tmp3 = _mod16723[arg0][arg1];
    }
  }
  return tmp3;
};