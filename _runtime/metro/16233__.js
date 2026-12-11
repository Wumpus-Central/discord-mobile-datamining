// _runtime/metro/16233__.js
import withoutSetter from "../16234_withoutSetter.js";
import _mod16245 from "16245__.js";
import _mod16247 from "16247__.js";
import _mod16250 from "16250__.js";
import _mod16253 from "16253__.js";
import _mod16254 from "16254__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16245(arg0)) {
    if (!_mod16247(arg0)) {
      let str = arg1;
      const tmp4 = _mod16250(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16253(tmp4, arg0, str);
        if (_mod16245(tmp5)) {
          if (!_mod16247(tmp5)) {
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
        return _mod16254(arg0, str2);
      }
    }
  }
  return arg0;
};
