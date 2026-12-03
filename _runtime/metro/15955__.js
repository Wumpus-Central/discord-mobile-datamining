// _runtime/metro/15955__.js
import withoutSetter from "../15956_withoutSetter.js";
import _mod15967 from "15967__.js";
import _mod15969 from "15969__.js";
import _mod15972 from "15972__.js";
import _mod15975 from "15975__.js";
import _mod15976 from "15976__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod15967(arg0)) {
    if (!_mod15969(arg0)) {
      let str = arg1;
      const tmp4 = _mod15972(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod15975(tmp4, arg0, str);
        if (_mod15967(tmp5)) {
          if (!_mod15969(tmp5)) {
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
        return _mod15976(arg0, str2);
      }
    }
  }
  return arg0;
};
