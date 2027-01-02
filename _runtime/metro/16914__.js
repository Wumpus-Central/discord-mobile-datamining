// === Module 16914: ? ===

// Module 16914
import _mod16886 from "module_16886" /* 16886 */;
import _mod16912 from "module_16912" /* 16912 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16886[arg0];
    let tmp8;
    if (_mod16912(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16886[arg0];
    if (tmp3) {
      tmp3 = _mod16886[arg0][arg1];
    }
  }
  return tmp3;
};