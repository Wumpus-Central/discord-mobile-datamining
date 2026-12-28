// _runtime/metro/16745__.js
import withoutSetter from "../16746_withoutSetter.js";
import _mod16757 from "16757__.js";
import _mod16759 from "16759__.js";
import _mod16762 from "16762__.js";
import _mod16765 from "16765__.js";
import _mod16766 from "16766__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16757(arg0)) {
    if (!_mod16759(arg0)) {
      let str = arg1;
      const tmp4 = _mod16762(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16765(tmp4, arg0, str);
        if (_mod16757(tmp5)) {
          if (!_mod16759(tmp5)) {
            const tmp9 = new TypeError("Can't convert object to primitive value");
            throw tmp9;
          }
        }
        return tmp5;
      } else {
        let str2 = str;
        if (undefined === str) {
          str2 = "number";
        }
        return _mod16766(arg0, str2);
      }
    }
  }
  return arg0;
};
