// _runtime/metro/16464__.js
import _mod16403 from "16403__.js";
import _mod16404 from "16404__.js";
import _mod16406 from "16406__.js";
import _mod16407 from "16407__.js";
import _mod16424 from "16424__.js";
import _mod16433 from "16433__.js";
import _mod16453 from "16453__.js";
import _mod16465 from "16465__.js";

let closure_4 = _mod16407([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16424(arg0);
    const f = _mod16453.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16406(arguments[num]);
      if (f) {
        let tmp8 = _mod16465(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16465(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16403;
        if (tmp12) {
          tmp12 = !_mod16433(tmp2, tmp5, tmp9);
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
