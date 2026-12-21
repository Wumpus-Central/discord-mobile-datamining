// === Module 16601: ? ===

// Module 16601
import withoutSetter from "withoutSetter" /* 16602 */;
import _mod16613 from "module_16613" /* 16613 */;
import _mod16615 from "module_16615" /* 16615 */;
import _mod16618 from "module_16618" /* 16618 */;
import _mod16621 from "module_16621" /* 16621 */;
import _mod16622 from "module_16622" /* 16622 */;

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