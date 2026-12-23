// _runtime/metro/16777__.js
import _mod16716 from "16716__.js";
import _mod16717 from "16717__.js";
import _mod16719 from "16719__.js";
import _mod16720 from "16720__.js";
import _mod16737 from "16737__.js";
import _mod16746 from "16746__.js";
import _mod16766 from "16766__.js";
import _mod16778 from "16778__.js";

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
