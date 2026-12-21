// === Module 16652: ? ===

// Module 16652
import _mod16591 from "module_16591" /* 16591 */;
import _mod16592 from "module_16592" /* 16592 */;
import _mod16594 from "module_16594" /* 16594 */;
import _mod16595 from "module_16595" /* 16595 */;
import _mod16612 from "module_16612" /* 16612 */;
import _mod16621 from "module_16621" /* 16621 */;
import _mod16641 from "module_16641" /* 16641 */;
import _mod16653 from "module_16653" /* 16653 */;

let closure_4 = _mod16595([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16612(arg0);
    const f = _mod16641.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16594(arguments[num]);
      if (f) {
        let tmp8 = _mod16653(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16653(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16591;
        if (tmp12) {
          tmp12 = !_mod16621(tmp2, tmp5, tmp9);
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