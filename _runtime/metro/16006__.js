// _runtime/metro/16006__.js
import _mod15945 from "15945__.js";
import _mod15946 from "15946__.js";
import _mod15948 from "15948__.js";
import _mod15949 from "15949__.js";
import _mod15966 from "15966__.js";
import _mod15975 from "15975__.js";
import _mod15995 from "15995__.js";
import _mod16007 from "16007__.js";

let closure_4 = _mod15949([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod15966(arg0);
    const f = _mod15995.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod15948(arguments[num]);
      if (f) {
        let tmp8 = _mod16007(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16007(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod15945;
        if (tmp12) {
          tmp12 = !_mod15975(tmp2, tmp5, tmp9);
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
