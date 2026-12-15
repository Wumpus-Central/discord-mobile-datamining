// _runtime/metro/16410__.js
import _mod16349 from "16349__.js";
import _mod16350 from "16350__.js";
import _mod16352 from "16352__.js";
import _mod16353 from "16353__.js";
import _mod16370 from "16370__.js";
import _mod16379 from "16379__.js";
import _mod16399 from "16399__.js";
import _mod16411 from "16411__.js";

let closure_4 = _mod16353([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16370(arg0);
    const f = _mod16399.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16352(arguments[num]);
      if (f) {
        let tmp8 = _mod16411(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16411(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16349;
        if (tmp12) {
          tmp12 = !_mod16379(tmp2, tmp5, tmp9);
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
