// _runtime/metro/16330__.js
import _mod16269 from "16269__.js";
import _mod16270 from "16270__.js";
import _mod16272 from "16272__.js";
import _mod16273 from "16273__.js";
import _mod16290 from "16290__.js";
import _mod16299 from "16299__.js";
import _mod16319 from "16319__.js";
import _mod16331 from "16331__.js";

let closure_4 = _mod16273([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16290(arg0);
    const f = _mod16319.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16272(arguments[num]);
      if (f) {
        let tmp8 = _mod16331(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16331(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16269;
        if (tmp12) {
          tmp12 = !_mod16299(tmp2, tmp5, tmp9);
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
