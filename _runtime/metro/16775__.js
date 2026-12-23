// === Module 16775: ? ===

// Module 16775
import _mod16714 from "module_16714" /* 16714 */;
import _mod16715 from "module_16715" /* 16715 */;
import _mod16717 from "module_16717" /* 16717 */;
import _mod16718 from "module_16718" /* 16718 */;
import _mod16735 from "module_16735" /* 16735 */;
import _mod16744 from "module_16744" /* 16744 */;
import _mod16764 from "module_16764" /* 16764 */;
import _mod16776 from "module_16776" /* 16776 */;

let closure_4 = _mod16718([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16735(arg0);
    const f = _mod16764.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16717(arguments[num]);
      if (f) {
        let tmp8 = _mod16776(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16776(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16714;
        if (tmp12) {
          tmp12 = !_mod16744(tmp2, tmp5, tmp9);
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