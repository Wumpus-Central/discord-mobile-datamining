// _runtime/metro/16146__.js
import _mod16085 from "16085__.js";
import _mod16086 from "16086__.js";
import _mod16088 from "16088__.js";
import _mod16089 from "16089__.js";
import _mod16106 from "16106__.js";
import _mod16115 from "16115__.js";
import _mod16135 from "16135__.js";
import _mod16147 from "16147__.js";

let closure_4 = _mod16089([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16106(arg0);
    const f = _mod16135.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16088(arguments[num]);
      if (f) {
        let tmp8 = _mod16147(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16147(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16085;
        if (tmp12) {
          tmp12 = !_mod16115(tmp2, tmp5, tmp9);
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
