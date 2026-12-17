// === Module 16428: ? ===

// Module 16428
import _mod16400 from "module_16400" /* 16400 */;
import _mod16426 from "module_16426" /* 16426 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16400[arg0];
    let tmp8;
    if (_mod16426(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16400[arg0];
    if (tmp3) {
      tmp3 = _mod16400[arg0][arg1];
    }
  }
  return tmp3;
};