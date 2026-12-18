// _runtime/metro/16587__.js
import _mod16526 from "16526__.js";
import _mod16527 from "16527__.js";
import _mod16529 from "16529__.js";
import _mod16530 from "16530__.js";
import _mod16547 from "16547__.js";
import _mod16556 from "16556__.js";
import _mod16576 from "16576__.js";
import _mod16588 from "16588__.js";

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
