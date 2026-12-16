// _runtime/metro/16374__.js
import withoutSetter from "../16375_withoutSetter.js";
import _mod16386 from "16386__.js";
import _mod16388 from "16388__.js";
import _mod16391 from "16391__.js";
import _mod16394 from "16394__.js";
import _mod16395 from "16395__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16386(arg0)) {
    if (!_mod16388(arg0)) {
      let str = arg1;
      const tmp4 = _mod16391(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16394(tmp4, arg0, str);
        if (_mod16386(tmp5)) {
          if (!_mod16388(tmp5)) {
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
        return _mod16395(arg0, str2);
      }
    }
  }
  return arg0;
};
