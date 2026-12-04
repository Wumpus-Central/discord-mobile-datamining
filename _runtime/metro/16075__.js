// === Module 16075: ? ===

// Module 16075
import _mod16014 from "module_16014" /* 16014 */;
import _mod16015 from "module_16015" /* 16015 */;
import _mod16017 from "module_16017" /* 16017 */;
import _mod16018 from "module_16018" /* 16018 */;
import _mod16035 from "module_16035" /* 16035 */;
import _mod16044 from "module_16044" /* 16044 */;
import _mod16064 from "module_16064" /* 16064 */;
import _mod16076 from "module_16076" /* 16076 */;

let closure_4 = _mod16018([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16035(arg0);
    const f = _mod16064.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16017(arguments[num]);
      if (f) {
        let tmp8 = _mod16076(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16076(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16014;
        if (tmp12) {
          tmp12 = !_mod16044(tmp2, tmp5, tmp9);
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