// _runtime/metro/15753__.js
import withoutSetter from "../15754_withoutSetter.js";
import _mod15765 from "15765__.js";
import _mod15767 from "15767__.js";
import _mod15770 from "15770__.js";
import _mod15773 from "15773__.js";
import _mod15774 from "15774__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod15765(arg0)) {
    if (!_mod15767(arg0)) {
      let str = arg1;
      const tmp4 = _mod15770(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod15773(tmp4, arg0, str);
        if (_mod15765(tmp5)) {
          if (!_mod15767(tmp5)) {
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
        return _mod15774(arg0, str2);
      }
    }
  }
  return arg0;
};
