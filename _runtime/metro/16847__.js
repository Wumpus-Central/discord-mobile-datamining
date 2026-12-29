// === Module 16847: ? ===

// Module 16847
import _mod16786 from "module_16786" /* 16786 */;
import _mod16787 from "module_16787" /* 16787 */;
import _mod16789 from "module_16789" /* 16789 */;
import _mod16790 from "module_16790" /* 16790 */;
import _mod16807 from "module_16807" /* 16807 */;
import _mod16816 from "module_16816" /* 16816 */;
import _mod16836 from "module_16836" /* 16836 */;
import _mod16848 from "module_16848" /* 16848 */;

let closure_4 = _mod16790([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16807(arg0);
    const f = _mod16836.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16789(arguments[num]);
      if (f) {
        let tmp8 = _mod16848(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16848(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16786;
        if (tmp12) {
          tmp12 = !_mod16816(tmp2, tmp5, tmp9);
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