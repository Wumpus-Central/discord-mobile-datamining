// === Module 16752: ? ===

// Module 16752
import _mod16724 from "module_16724" /* 16724 */;
import _mod16750 from "module_16750" /* 16750 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16724[arg0];
    let tmp8;
    if (_mod16750(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16724[arg0];
    if (tmp3) {
      tmp3 = _mod16724[arg0][arg1];
    }
  }
  return tmp3;
};