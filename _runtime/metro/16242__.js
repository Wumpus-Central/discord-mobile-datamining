// === Module 16242: ? ===

// Module 16242
import _mod16181 from "module_16181" /* 16181 */;
import _mod16182 from "module_16182" /* 16182 */;
import _mod16184 from "module_16184" /* 16184 */;
import _mod16185 from "module_16185" /* 16185 */;
import _mod16202 from "module_16202" /* 16202 */;
import _mod16211 from "module_16211" /* 16211 */;
import _mod16231 from "module_16231" /* 16231 */;
import _mod16243 from "module_16243" /* 16243 */;

let closure_4 = _mod16185([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16202(arg0);
    const f = _mod16231.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16184(arguments[num]);
      if (f) {
        let tmp8 = _mod16243(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16243(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16181;
        if (tmp12) {
          tmp12 = !_mod16211(tmp2, tmp5, tmp9);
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