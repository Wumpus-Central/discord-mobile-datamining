// _runtime/metro/16601__.js
import withoutSetter from "../16602_withoutSetter.js";
import _mod16613 from "16613__.js";
import _mod16615 from "16615__.js";
import _mod16618 from "16618__.js";
import _mod16621 from "16621__.js";
import _mod16622 from "16622__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16613(arg0)) {
    if (!_mod16615(arg0)) {
      let str = arg1;
      const tmp4 = _mod16618(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16621(tmp4, arg0, str);
        if (_mod16613(tmp5)) {
          if (!_mod16615(tmp5)) {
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
        return _mod16622(arg0, str2);
      }
    }
  }
  return arg0;
};
