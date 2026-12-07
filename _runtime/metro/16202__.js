// _runtime/metro/16202__.js
import _mod16141 from "16141__.js";
import _mod16142 from "16142__.js";
import _mod16144 from "16144__.js";
import _mod16145 from "16145__.js";
import _mod16162 from "16162__.js";
import _mod16171 from "16171__.js";
import _mod16191 from "16191__.js";
import _mod16203 from "16203__.js";

let closure_4 = _mod16145([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16162(arg0);
    const f = _mod16191.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16144(arguments[num]);
      if (f) {
        let tmp8 = _mod16203(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16203(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16141;
        if (tmp12) {
          tmp12 = !_mod16171(tmp2, tmp5, tmp9);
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
