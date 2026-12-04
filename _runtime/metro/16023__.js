// _runtime/metro/16023__.js
import withoutSetter from "../16024_withoutSetter.js";
import _mod16035 from "16035__.js";
import _mod16037 from "16037__.js";
import _mod16040 from "16040__.js";
import _mod16043 from "16043__.js";
import _mod16044 from "16044__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16035(arg0)) {
    if (!_mod16037(arg0)) {
      let str = arg1;
      const tmp4 = _mod16040(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16043(tmp4, arg0, str);
        if (_mod16035(tmp5)) {
          if (!_mod16037(tmp5)) {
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
        return _mod16044(arg0, str2);
      }
    }
  }
  return arg0;
};
