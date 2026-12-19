// === Module 16608: ? ===

// Module 16608
import _mod16580 from "module_16580" /* 16580 */;
import _mod16606 from "module_16606" /* 16606 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16580[arg0];
    let tmp8;
    if (_mod16606(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16580[arg0];
    if (tmp3) {
      tmp3 = _mod16580[arg0][arg1];
    }
  }
  return tmp3;
};