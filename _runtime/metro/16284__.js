// === Module 16284: ? ===

// Module 16284
import _mod16223 from "module_16223" /* 16223 */;
import _mod16224 from "module_16224" /* 16224 */;
import _mod16226 from "module_16226" /* 16226 */;
import _mod16227 from "module_16227" /* 16227 */;
import _mod16244 from "module_16244" /* 16244 */;
import _mod16253 from "module_16253" /* 16253 */;
import _mod16273 from "module_16273" /* 16273 */;
import _mod16285 from "module_16285" /* 16285 */;

let closure_4 = _mod16227([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16244(arg0);
    const f = _mod16273.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16226(arguments[num]);
      if (f) {
        let tmp8 = _mod16285(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16285(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16223;
        if (tmp12) {
          tmp12 = !_mod16253(tmp2, tmp5, tmp9);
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