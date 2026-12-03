// === Module 16006: ? ===

// Module 16006
import _mod15945 from "module_15945" /* 15945 */;
import _mod15946 from "module_15946" /* 15946 */;
import _mod15948 from "module_15948" /* 15948 */;
import _mod15949 from "module_15949" /* 15949 */;
import _mod15966 from "module_15966" /* 15966 */;
import _mod15975 from "module_15975" /* 15975 */;
import _mod15995 from "module_15995" /* 15995 */;
import _mod16007 from "module_16007" /* 16007 */;

let closure_4 = _mod15949([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod15966(arg0);
    const f = _mod15995.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod15948(arguments[num]);
      if (f) {
        let tmp8 = _mod16007(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16007(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod15945;
        if (tmp12) {
          tmp12 = !_mod15975(tmp2, tmp5, tmp9);
        }
        if (!tmp12) {
          tmp[tmp9] = tmp5[tmp9];
        }
      }
    }
    return tmp;
  };
}

export default assign;