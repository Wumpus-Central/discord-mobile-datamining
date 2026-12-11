// _runtime/metro/16284__.js
import _mod16223 from "16223__.js";
import _mod16224 from "16224__.js";
import _mod16226 from "16226__.js";
import _mod16227 from "16227__.js";
import _mod16244 from "16244__.js";
import _mod16253 from "16253__.js";
import _mod16273 from "16273__.js";
import _mod16285 from "16285__.js";

let closure_4 = _mod16227([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16244(arg0);
    const f = _mod16273.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16226(arguments[num]);
      if (f) {
        let tmp8 = _mod16285(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16285(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16223;
        if (tmp12) {
          tmp12 = !_mod16253(tmp2, tmp5, tmp9);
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
