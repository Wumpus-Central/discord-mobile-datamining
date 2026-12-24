// _runtime/metro/16787__.js
import _mod16726 from "16726__.js";
import _mod16727 from "16727__.js";
import _mod16729 from "16729__.js";
import _mod16730 from "16730__.js";
import _mod16747 from "16747__.js";
import _mod16756 from "16756__.js";
import _mod16776 from "16776__.js";
import _mod16788 from "16788__.js";

let closure_4 = _mod16730([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16747(arg0);
    const f = _mod16776.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16729(arguments[num]);
      if (f) {
        let tmp8 = _mod16788(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16788(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16726;
        if (tmp12) {
          tmp12 = !_mod16756(tmp2, tmp5, tmp9);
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
