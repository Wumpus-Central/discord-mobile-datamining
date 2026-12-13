// === Module 16295: ? ===

// Module 16295
import _mod16267 from "module_16267" /* 16267 */;
import _mod16293 from "module_16293" /* 16293 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16267[arg0];
    let tmp8;
    if (_mod16293(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16267[arg0];
    if (tmp3) {
      tmp3 = _mod16267[arg0][arg1];
    }
  }
  return tmp3;
};