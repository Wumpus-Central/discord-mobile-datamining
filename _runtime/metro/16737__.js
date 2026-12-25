// _runtime/metro/16737__.js
import withoutSetter from "../16738_withoutSetter.js";
import _mod16749 from "16749__.js";
import _mod16751 from "16751__.js";
import _mod16754 from "16754__.js";
import _mod16757 from "16757__.js";
import _mod16758 from "16758__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16749(arg0)) {
    if (!_mod16751(arg0)) {
      let str = arg1;
      const tmp4 = _mod16754(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16757(tmp4, arg0, str);
        if (_mod16749(tmp5)) {
          if (!_mod16751(tmp5)) {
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
        return _mod16758(arg0, str2);
      }
    }
  }
  return arg0;
};
