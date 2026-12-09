// _runtime/metro/16242__.js
import _mod16181 from "16181__.js";
import _mod16182 from "16182__.js";
import _mod16184 from "16184__.js";
import _mod16185 from "16185__.js";
import _mod16202 from "16202__.js";
import _mod16211 from "16211__.js";
import _mod16231 from "16231__.js";
import _mod16243 from "16243__.js";

let closure_4 = _mod16185([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16202(arg0);
    const f = _mod16231.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16184(arguments[num]);
      if (f) {
        let tmp8 = _mod16243(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16243(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16181;
        if (tmp12) {
          tmp12 = !_mod16211(tmp2, tmp5, tmp9);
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
