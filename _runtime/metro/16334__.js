// _runtime/metro/16334__.js
import _mod16273 from "16273__.js";
import _mod16274 from "16274__.js";
import _mod16276 from "16276__.js";
import _mod16277 from "16277__.js";
import _mod16294 from "16294__.js";
import _mod16303 from "16303__.js";
import _mod16323 from "16323__.js";
import _mod16335 from "16335__.js";

let closure_4 = _mod16277([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16294(arg0);
    const f = _mod16323.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16276(arguments[num]);
      if (f) {
        let tmp8 = _mod16335(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16335(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16273;
        if (tmp12) {
          tmp12 = !_mod16303(tmp2, tmp5, tmp9);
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
