// === Module 16587: ? ===

// Module 16587
import _mod16526 from "module_16526" /* 16526 */;
import _mod16527 from "module_16527" /* 16527 */;
import _mod16529 from "module_16529" /* 16529 */;
import _mod16530 from "module_16530" /* 16530 */;
import _mod16547 from "module_16547" /* 16547 */;
import _mod16556 from "module_16556" /* 16556 */;
import _mod16576 from "module_16576" /* 16576 */;
import _mod16588 from "module_16588" /* 16588 */;

let closure_4 = _mod16530([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16547(arg0);
    const f = _mod16576.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16529(arguments[num]);
      if (f) {
        let tmp8 = _mod16588(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16588(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16526;
        if (tmp12) {
          tmp12 = !_mod16556(tmp2, tmp5, tmp9);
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