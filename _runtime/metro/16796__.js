// === Module 16796: ? ===

// Module 16796
import _mod16735 from "module_16735" /* 16735 */;
import _mod16736 from "module_16736" /* 16736 */;
import _mod16738 from "module_16738" /* 16738 */;
import _mod16739 from "module_16739" /* 16739 */;
import _mod16756 from "module_16756" /* 16756 */;
import _mod16765 from "module_16765" /* 16765 */;
import _mod16785 from "module_16785" /* 16785 */;
import _mod16797 from "module_16797" /* 16797 */;

let closure_4 = _mod16739([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16756(arg0);
    const f = _mod16785.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16738(arguments[num]);
      if (f) {
        let tmp8 = _mod16797(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16797(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16735;
        if (tmp12) {
          tmp12 = !_mod16765(tmp2, tmp5, tmp9);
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