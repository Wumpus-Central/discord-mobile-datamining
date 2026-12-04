// _runtime/metro/16075__.js
import _mod16014 from "16014__.js";
import _mod16015 from "16015__.js";
import _mod16017 from "16017__.js";
import _mod16018 from "16018__.js";
import _mod16035 from "16035__.js";
import _mod16044 from "16044__.js";
import _mod16064 from "16064__.js";
import _mod16076 from "16076__.js";

let closure_4 = _mod16018([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16035(arg0);
    const f = _mod16064.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16017(arguments[num]);
      if (f) {
        let tmp8 = _mod16076(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16076(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16014;
        if (tmp12) {
          tmp12 = !_mod16044(tmp2, tmp5, tmp9);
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
