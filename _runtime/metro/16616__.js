// === Module 16616: ? ===

// Module 16616
import _mod16588 from "module_16588" /* 16588 */;
import _mod16614 from "module_16614" /* 16614 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16588[arg0];
    let tmp8;
    if (_mod16614(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16588[arg0];
    if (tmp3) {
      tmp3 = _mod16588[arg0][arg1];
    }
  }
  return tmp3;
};