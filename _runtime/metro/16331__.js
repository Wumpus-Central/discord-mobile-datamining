// _runtime/metro/16331__.js
import _mod16270 from "16270__.js";
import _mod16271 from "16271__.js";
import _mod16273 from "16273__.js";
import _mod16274 from "16274__.js";
import _mod16291 from "16291__.js";
import _mod16300 from "16300__.js";
import _mod16320 from "16320__.js";
import _mod16332 from "16332__.js";

let closure_4 = _mod16274([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16291(arg0);
    const f = _mod16320.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16273(arguments[num]);
      if (f) {
        let tmp8 = _mod16332(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16332(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16270;
        if (tmp12) {
          tmp12 = !_mod16300(tmp2, tmp5, tmp9);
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
