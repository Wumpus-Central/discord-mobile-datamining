// _runtime/metro/16736__.js
import withoutSetter from "../16737_withoutSetter.js";
import _mod16748 from "16748__.js";
import _mod16750 from "16750__.js";
import _mod16753 from "16753__.js";
import _mod16756 from "16756__.js";
import _mod16757 from "16757__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16748(arg0)) {
    if (!_mod16750(arg0)) {
      let str = arg1;
      const tmp4 = _mod16753(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16756(tmp4, arg0, str);
        if (_mod16748(tmp5)) {
          if (!_mod16750(tmp5)) {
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
        return _mod16757(arg0, str2);
      }
    }
  }
  return arg0;
};
