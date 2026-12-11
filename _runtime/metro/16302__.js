// === Module 16302: ? ===

// Module 16302
import _mod16241 from "module_16241" /* 16241 */;
import _mod16242 from "module_16242" /* 16242 */;
import _mod16244 from "module_16244" /* 16244 */;
import _mod16245 from "module_16245" /* 16245 */;
import _mod16262 from "module_16262" /* 16262 */;
import _mod16271 from "module_16271" /* 16271 */;
import _mod16291 from "module_16291" /* 16291 */;
import _mod16303 from "module_16303" /* 16303 */;

let closure_4 = _mod16245([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16262(arg0);
    const f = _mod16291.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16244(arguments[num]);
      if (f) {
        let tmp8 = _mod16303(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16303(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16241;
        if (tmp12) {
          tmp12 = !_mod16271(tmp2, tmp5, tmp9);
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