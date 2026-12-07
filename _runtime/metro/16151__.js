// _runtime/metro/16151__.js
import withoutSetter from "../16152_withoutSetter.js";
import _mod16163 from "16163__.js";
import _mod16165 from "16165__.js";
import _mod16168 from "16168__.js";
import _mod16171 from "16171__.js";
import _mod16172 from "16172__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16163(arg0)) {
    if (!_mod16165(arg0)) {
      let str = arg1;
      const tmp4 = _mod16168(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16171(tmp4, arg0, str);
        if (_mod16163(tmp5)) {
          if (!_mod16165(tmp5)) {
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
        return _mod16172(arg0, str2);
      }
    }
  }
  return arg0;
};
