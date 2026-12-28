// _runtime/metro/16796__.js
import _mod16735 from "16735__.js";
import _mod16736 from "16736__.js";
import _mod16738 from "16738__.js";
import _mod16739 from "16739__.js";
import _mod16756 from "16756__.js";
import _mod16765 from "16765__.js";
import _mod16785 from "16785__.js";
import _mod16797 from "16797__.js";

let closure_4 = _mod16739([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16756(arg0);
    const f = _mod16785.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16738(arguments[num]);
      if (f) {
        let tmp8 = _mod16797(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16797(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16735;
        if (tmp12) {
          tmp12 = !_mod16765(tmp2, tmp5, tmp9);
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
