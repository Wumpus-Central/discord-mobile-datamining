// === Module 16374: ? ===

// Module 16374
import _mod16346 from "module_16346" /* 16346 */;
import _mod16372 from "module_16372" /* 16372 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16346[arg0];
    let tmp8;
    if (_mod16372(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16346[arg0];
    if (tmp3) {
      tmp3 = _mod16346[arg0][arg1];
    }
  }
  return tmp3;
};