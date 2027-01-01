// _runtime/metro/16894__.js
import withoutSetter from "../16895_withoutSetter.js";
import _mod16906 from "16906__.js";
import _mod16908 from "16908__.js";
import _mod16911 from "16911__.js";
import _mod16914 from "16914__.js";
import _mod16915 from "16915__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16906(arg0)) {
    if (!_mod16908(arg0)) {
      let str = arg1;
      const tmp4 = _mod16911(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16914(tmp4, arg0, str);
        if (_mod16906(tmp5)) {
          if (!_mod16908(tmp5)) {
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
        return _mod16915(arg0, str2);
      }
    }
  }
  return arg0;
};
