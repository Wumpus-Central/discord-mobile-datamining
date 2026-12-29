// _runtime/metro/16796__.js
import withoutSetter from "../16797_withoutSetter.js";
import _mod16808 from "16808__.js";
import _mod16810 from "16810__.js";
import _mod16813 from "16813__.js";
import _mod16816 from "16816__.js";
import _mod16817 from "16817__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16808(arg0)) {
    if (!_mod16810(arg0)) {
      let str = arg1;
      const tmp4 = _mod16813(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16816(tmp4, arg0, str);
        if (_mod16808(tmp5)) {
          if (!_mod16810(tmp5)) {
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
        return _mod16817(arg0, str2);
      }
    }
  }
  return arg0;
};
