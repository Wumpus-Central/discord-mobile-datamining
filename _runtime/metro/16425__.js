// === Module 16425: ? ===

// Module 16425
import _mod16364 from "module_16364" /* 16364 */;
import _mod16365 from "module_16365" /* 16365 */;
import _mod16367 from "module_16367" /* 16367 */;
import _mod16368 from "module_16368" /* 16368 */;
import _mod16385 from "module_16385" /* 16385 */;
import _mod16394 from "module_16394" /* 16394 */;
import _mod16414 from "module_16414" /* 16414 */;
import _mod16426 from "module_16426" /* 16426 */;

let closure_4 = _mod16368([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16385(arg0);
    const f = _mod16414.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16367(arguments[num]);
      if (f) {
        let tmp8 = _mod16426(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16426(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16364;
        if (tmp12) {
          tmp12 = !_mod16394(tmp2, tmp5, tmp9);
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