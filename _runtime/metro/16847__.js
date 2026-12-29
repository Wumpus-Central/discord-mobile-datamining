// _runtime/metro/16847__.js
import _mod16786 from "16786__.js";
import _mod16787 from "16787__.js";
import _mod16789 from "16789__.js";
import _mod16790 from "16790__.js";
import _mod16807 from "16807__.js";
import _mod16816 from "16816__.js";
import _mod16836 from "16836__.js";
import _mod16848 from "16848__.js";

let closure_4 = _mod16790([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16807(arg0);
    const f = _mod16836.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16789(arguments[num]);
      if (f) {
        let tmp8 = _mod16848(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16848(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16786;
        if (tmp12) {
          tmp12 = !_mod16816(tmp2, tmp5, tmp9);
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
