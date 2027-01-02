// _runtime/metro/16950__.js
import _mod16889 from "16889__.js";
import _mod16890 from "16890__.js";
import _mod16892 from "16892__.js";
import _mod16893 from "16893__.js";
import _mod16910 from "16910__.js";
import _mod16919 from "16919__.js";
import _mod16939 from "16939__.js";
import _mod16951 from "16951__.js";

let closure_4 = _mod16893([].concat);
if (!assign) {
  assign = function assign(arg0, arg1) {
    const tmp = _mod16910(arg0);
    const f = _mod16939.f;
    for (let num = 1; length > num; num = num + 1) {
      let tmp5 = _mod16892(arguments[num]);
      if (f) {
        let tmp8 = _mod16951(tmp5);
        let arr = closure_4(tmp8, f(tmp5));
      } else {
        arr = _mod16951(tmp5);
      }
      let length2 = arr.length;
      for (let num2 = 0; length2 > num2; num2 = num2 + 1) {
        let tmp9 = arr[num2];
        let tmp12 = _mod16889;
        if (tmp12) {
          tmp12 = !_mod16919(tmp2, tmp5, tmp9);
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
