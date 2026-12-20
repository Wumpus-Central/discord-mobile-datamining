// _runtime/metro/16647__.js
import _mod16586 from "16586__.js";
import _mod16587 from "16587__.js";
import _mod16589 from "16589__.js";
import _mod16590 from "16590__.js";
import _mod16607 from "16607__.js";
import _mod16616 from "16616__.js";
import _mod16636 from "16636__.js";
import _mod16648 from "16648__.js";

let closure_4 = _mod16590([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16607(arg0);
    const f = _mod16636.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16589(arguments[num]);
      if (f) {
        let tmp8 = _mod16648(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16648(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16586;
        if (tmp12) {
          tmp12 = !_mod16616(tmp2, tmp5, tmp9);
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
