// _runtime/metro/15951__.js
import _mod15890 from "15890__.js";
import _mod15891 from "15891__.js";
import _mod15893 from "15893__.js";
import _mod15894 from "15894__.js";
import _mod15911 from "15911__.js";
import _mod15920 from "15920__.js";
import _mod15940 from "15940__.js";
import _mod15952 from "15952__.js";

let closure_4 = _mod15894([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod15911(arg0);
    const f = _mod15940.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod15893(arguments[num]);
      if (f) {
        let tmp8 = _mod15952(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod15952(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod15890;
        if (tmp12) {
          tmp12 = !_mod15920(tmp2, tmp5, tmp9);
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
