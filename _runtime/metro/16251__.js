// _runtime/metro/16251__.js
import withoutSetter from "../16252_withoutSetter.js";
import _mod16263 from "16263__.js";
import _mod16265 from "16265__.js";
import _mod16268 from "16268__.js";
import _mod16271 from "16271__.js";
import _mod16272 from "16272__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16263(arg0)) {
    if (!_mod16265(arg0)) {
      let str = arg1;
      const tmp4 = _mod16268(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16271(tmp4, arg0, str);
        if (_mod16263(tmp5)) {
          if (!_mod16265(tmp5)) {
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
        return _mod16272(arg0, str2);
      }
    }
  }
  return arg0;
};
