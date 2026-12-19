// === Module 16644: ? ===

// Module 16644
import _mod16583 from "module_16583" /* 16583 */;
import _mod16584 from "module_16584" /* 16584 */;
import _mod16586 from "module_16586" /* 16586 */;
import _mod16587 from "module_16587" /* 16587 */;
import _mod16604 from "module_16604" /* 16604 */;
import _mod16613 from "module_16613" /* 16613 */;
import _mod16633 from "module_16633" /* 16633 */;
import _mod16645 from "module_16645" /* 16645 */;

let closure_4 = _mod16587([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16604(arg0);
    const f = _mod16633.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16586(arguments[num]);
      if (f) {
        let tmp8 = _mod16645(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16645(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16583;
        if (tmp12) {
          tmp12 = !_mod16613(tmp2, tmp5, tmp9);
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