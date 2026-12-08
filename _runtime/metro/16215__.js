// _runtime/metro/16215__.js
import _mod16154 from "16154__.js";
import _mod16155 from "16155__.js";
import _mod16157 from "16157__.js";
import _mod16158 from "16158__.js";
import _mod16175 from "16175__.js";
import _mod16184 from "16184__.js";
import _mod16204 from "16204__.js";
import _mod16216 from "16216__.js";

let closure_4 = _mod16158([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16175(arg0);
    const f = _mod16204.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16157(arguments[num]);
      if (f) {
        let tmp8 = _mod16216(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16216(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16154;
        if (tmp12) {
          tmp12 = !_mod16184(tmp2, tmp5, tmp9);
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
