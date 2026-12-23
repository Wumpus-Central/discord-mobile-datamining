// === Module 16777: ? ===

// Module 16777
import _mod16716 from "module_16716" /* 16716 */;
import _mod16717 from "module_16717" /* 16717 */;
import _mod16719 from "module_16719" /* 16719 */;
import _mod16720 from "module_16720" /* 16720 */;
import _mod16737 from "module_16737" /* 16737 */;
import _mod16746 from "module_16746" /* 16746 */;
import _mod16766 from "module_16766" /* 16766 */;
import _mod16778 from "module_16778" /* 16778 */;

let closure_4 = _mod16720([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16737(arg0);
    const f = _mod16766.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16719(arguments[num]);
      if (f) {
        let tmp8 = _mod16778(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16778(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16716;
        if (tmp12) {
          tmp12 = !_mod16746(tmp2, tmp5, tmp9);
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