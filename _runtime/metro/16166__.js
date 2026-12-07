// === Module 16166: ? ===

// Module 16166
import _mod16138 from "module_16138" /* 16138 */;
import _mod16164 from "module_16164" /* 16164 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16138[arg0];
    let tmp8;
    if (_mod16164(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16138[arg0];
    if (tmp3) {
      tmp3 = _mod16138[arg0][arg1];
    }
  }
  return tmp3;
};