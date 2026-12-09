// _runtime/metro/16191__.js
import withoutSetter from "../16192_withoutSetter.js";
import _mod16203 from "16203__.js";
import _mod16205 from "16205__.js";
import _mod16208 from "16208__.js";
import _mod16211 from "16211__.js";
import _mod16212 from "16212__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16203(arg0)) {
    if (!_mod16205(arg0)) {
      let str = arg1;
      const tmp4 = _mod16208(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16211(tmp4, arg0, str);
        if (_mod16203(tmp5)) {
          if (!_mod16205(tmp5)) {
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
        return _mod16212(arg0, str2);
      }
    }
  }
  return arg0;
};
