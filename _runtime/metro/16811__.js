// === Module 16811: ? ===

// Module 16811
import _mod16783 from "module_16783" /* 16783 */;
import _mod16809 from "module_16809" /* 16809 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16783[arg0];
    let tmp8;
    if (_mod16809(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16783[arg0];
    if (tmp3) {
      tmp3 = _mod16783[arg0][arg1];
    }
  }
  return tmp3;
};