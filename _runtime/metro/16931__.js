// _runtime/metro/16931__.js
import _mod16870 from "16870__.js";
import _mod16871 from "16871__.js";
import _mod16873 from "16873__.js";
import _mod16874 from "16874__.js";
import _mod16891 from "16891__.js";
import _mod16900 from "16900__.js";
import _mod16920 from "16920__.js";
import _mod16932 from "16932__.js";

let closure_4 = _mod16874([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16891(arg0);
    const f = _mod16920.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16873(arguments[num]);
      if (f) {
        let tmp8 = _mod16932(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16932(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16870;
        if (tmp12) {
          tmp12 = !_mod16900(tmp2, tmp5, tmp9);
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
