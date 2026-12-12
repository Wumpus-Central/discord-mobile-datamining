// === Module 16279: ? ===

// Module 16279
import withoutSetter from "withoutSetter" /* 16280 */;
import _mod16291 from "module_16291" /* 16291 */;
import _mod16293 from "module_16293" /* 16293 */;
import _mod16296 from "module_16296" /* 16296 */;
import _mod16299 from "module_16299" /* 16299 */;
import _mod16300 from "module_16300" /* 16300 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16291(arg0)) {
    if (!_mod16293(arg0)) {
      let str = arg1;
      const tmp4 = _mod16296(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16299(tmp4, arg0, str);
        if (_mod16291(tmp5)) {
          if (!_mod16293(tmp5)) {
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
        return _mod16300(arg0, str2);
      }
    }
  }
  return arg0;
};