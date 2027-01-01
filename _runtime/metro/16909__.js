// === Module 16909: ? ===

// Module 16909
import _mod16881 from "module_16881" /* 16881 */;
import _mod16907 from "module_16907" /* 16907 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16881[arg0];
    let tmp8;
    if (_mod16907(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16881[arg0];
    if (tmp3) {
      tmp3 = _mod16881[arg0][arg1];
    }
  }
  return tmp3;
};