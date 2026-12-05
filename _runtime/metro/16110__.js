// === Module 16110: ? ===

// Module 16110
import _mod16082 from "module_16082" /* 16082 */;
import _mod16108 from "module_16108" /* 16108 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16082[arg0];
    let tmp8;
    if (_mod16108(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16082[arg0];
    if (tmp3) {
      tmp3 = _mod16082[arg0][arg1];
    }
  }
  return tmp3;
};