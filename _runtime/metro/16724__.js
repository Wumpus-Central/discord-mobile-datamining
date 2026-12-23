// _runtime/metro/16724__.js
import withoutSetter from "../16725_withoutSetter.js";
import _mod16736 from "16736__.js";
import _mod16738 from "16738__.js";
import _mod16741 from "16741__.js";
import _mod16744 from "16744__.js";
import _mod16745 from "16745__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16736(arg0)) {
    if (!_mod16738(arg0)) {
      let str = arg1;
      const tmp4 = _mod16741(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16744(tmp4, arg0, str);
        if (_mod16736(tmp5)) {
          if (!_mod16738(tmp5)) {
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
        return _mod16745(arg0, str2);
      }
    }
  }
  return arg0;
};
