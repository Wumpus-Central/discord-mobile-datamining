// _runtime/metro/16644__.js
import _mod16583 from "16583__.js";
import _mod16584 from "16584__.js";
import _mod16586 from "16586__.js";
import _mod16587 from "16587__.js";
import _mod16604 from "16604__.js";
import _mod16613 from "16613__.js";
import _mod16633 from "16633__.js";
import _mod16645 from "16645__.js";

let closure_4 = _mod16587([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16604(arg0);
    const f = _mod16633.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16586(arguments[num]);
      if (f) {
        let tmp8 = _mod16645(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16645(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16583;
        if (tmp12) {
          tmp12 = !_mod16613(tmp2, tmp5, tmp9);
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
