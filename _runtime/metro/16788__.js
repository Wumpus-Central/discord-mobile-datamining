// === Module 16788: ? ===

// Module 16788
import _mod16727 from "module_16727" /* 16727 */;
import _mod16728 from "module_16728" /* 16728 */;
import _mod16730 from "module_16730" /* 16730 */;
import _mod16731 from "module_16731" /* 16731 */;
import _mod16748 from "module_16748" /* 16748 */;
import _mod16757 from "module_16757" /* 16757 */;
import _mod16777 from "module_16777" /* 16777 */;
import _mod16789 from "module_16789" /* 16789 */;

let closure_4 = _mod16731([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16748(arg0);
    const f = _mod16777.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16730(arguments[num]);
      if (f) {
        let tmp8 = _mod16789(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16789(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16727;
        if (tmp12) {
          tmp12 = !_mod16757(tmp2, tmp5, tmp9);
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