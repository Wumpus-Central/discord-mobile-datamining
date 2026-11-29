// _runtime/metro/15804__.js
import _mod15743 from "15743__.js";
import _mod15744 from "15744__.js";
import _mod15746 from "15746__.js";
import _mod15747 from "15747__.js";
import _mod15764 from "15764__.js";
import _mod15773 from "15773__.js";
import _mod15793 from "15793__.js";
import _mod15805 from "15805__.js";

let closure_4 = _mod15747([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod15764(arg0);
    const f = _mod15793.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod15746(arguments[num]);
      if (f) {
        let tmp8 = _mod15805(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod15805(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod15743;
        if (tmp12) {
          tmp12 = !_mod15773(tmp2, tmp5, tmp9);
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
