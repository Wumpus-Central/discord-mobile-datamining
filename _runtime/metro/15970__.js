// === Module 15970: ? ===

// Module 15970
import _mod15942 from "module_15942" /* 15942 */;
import _mod15968 from "module_15968" /* 15968 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod15942[arg0];
    let tmp8;
    if (_mod15968(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod15942[arg0];
    if (tmp3) {
      tmp3 = _mod15942[arg0][arg1];
    }
  }
  return tmp3;
};