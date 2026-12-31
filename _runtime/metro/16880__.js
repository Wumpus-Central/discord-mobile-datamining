// _runtime/metro/16880__.js
import withoutSetter from "../16881_withoutSetter.js";
import _mod16892 from "16892__.js";
import _mod16894 from "16894__.js";
import _mod16897 from "16897__.js";
import _mod16900 from "16900__.js";
import _mod16901 from "16901__.js";

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16892(arg0)) {
    if (!_mod16894(arg0)) {
      let str = arg1;
      const tmp4 = _mod16897(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16900(tmp4, arg0, str);
        if (_mod16892(tmp5)) {
          if (!_mod16894(tmp5)) {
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
        return _mod16901(arg0, str2);
      }
    }
  }
  return arg0;
};
