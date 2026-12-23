// === Module 16739: ? ===

// Module 16739
import _mod16711 from "module_16711" /* 16711 */;
import _mod16737 from "module_16737" /* 16737 */;


export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16711[arg0];
    let tmp8;
    if (_mod16737(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16711[arg0];
    if (tmp3) {
      tmp3 = _mod16711[arg0][arg1];
    }
  }
  return tmp3;
};