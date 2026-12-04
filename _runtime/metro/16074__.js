// _runtime/metro/16074__.js
import _mod16013 from "16013__.js";
import _mod16014 from "16014__.js";
import _mod16016 from "16016__.js";
import _mod16017 from "16017__.js";
import _mod16034 from "16034__.js";
import _mod16043 from "16043__.js";
import _mod16063 from "16063__.js";
import _mod16075 from "16075__.js";

let closure_4 = _mod16017([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16034(arg0);
    const f = _mod16063.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16016(arguments[num]);
      if (f) {
        let tmp8 = _mod16075(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16075(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16013;
        if (tmp12) {
          tmp12 = !_mod16043(tmp2, tmp5, tmp9);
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
