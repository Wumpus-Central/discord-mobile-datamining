// _runtime/metro/16536__.js
import withoutSetter from "../16537_withoutSetter.js";
import _mod16548 from "16548__.js";
import _mod16550 from "16550__.js";
import _mod16553 from "16553__.js";
import _mod16556 from "16556__.js";
import _mod16557 from "16557__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16548(arg0)) {
    if (!_mod16550(arg0)) {
      let str = arg1;
      const tmp4 = _mod16553(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16556(tmp4, arg0, str);
        if (_mod16548(tmp5)) {
          if (!_mod16550(tmp5)) {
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
        return _mod16557(arg0, str2);
      }
    }
  }
  return arg0;
};
