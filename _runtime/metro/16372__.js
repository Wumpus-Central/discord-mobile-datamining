// _runtime/metro/16372__.js
import withoutSetter from "../16373_withoutSetter.js";
import _mod16384 from "16384__.js";
import _mod16386 from "16386__.js";
import _mod16389 from "16389__.js";
import _mod16392 from "16392__.js";
import _mod16393 from "16393__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16384(arg0)) {
    if (!_mod16386(arg0)) {
      let str = arg1;
      const tmp4 = _mod16389(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16392(tmp4, arg0, str);
        if (_mod16384(tmp5)) {
          if (!_mod16386(tmp5)) {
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
        return _mod16393(arg0, str2);
      }
    }
  }
  return arg0;
};
