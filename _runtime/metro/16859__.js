// _runtime/metro/16859__.js
import withoutSetter from "../16860_withoutSetter.js";
import _mod16871 from "16871__.js";
import _mod16873 from "16873__.js";
import _mod16876 from "16876__.js";
import _mod16879 from "16879__.js";
import _mod16880 from "16880__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16871(arg0)) {
    if (!_mod16873(arg0)) {
      let str = arg1;
      const tmp4 = _mod16876(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16879(tmp4, arg0, str);
        if (_mod16871(tmp5)) {
          if (!_mod16873(tmp5)) {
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
        return _mod16880(arg0, str2);
      }
    }
  }
  return arg0;
};
