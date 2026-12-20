// === Module 16647: ? ===

// Module 16647
import _mod16586 from "module_16586" /* 16586 */;
import _mod16587 from "module_16587" /* 16587 */;
import _mod16589 from "module_16589" /* 16589 */;
import _mod16590 from "module_16590" /* 16590 */;
import _mod16607 from "module_16607" /* 16607 */;
import _mod16616 from "module_16616" /* 16616 */;
import _mod16636 from "module_16636" /* 16636 */;
import _mod16648 from "module_16648" /* 16648 */;

let closure_4 = _mod16590([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16607(arg0);
    const f = _mod16636.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16589(arguments[num]);
      if (f) {
        let tmp8 = _mod16648(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16648(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16586;
        if (tmp12) {
          tmp12 = !_mod16616(tmp2, tmp5, tmp9);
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