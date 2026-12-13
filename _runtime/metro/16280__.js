// === Module 16280: ? ===

// Module 16280
import withoutSetter from "withoutSetter" /* 16281 */;
import _mod16292 from "module_16292" /* 16292 */;
import _mod16294 from "module_16294" /* 16294 */;
import _mod16297 from "module_16297" /* 16297 */;
import _mod16300 from "module_16300" /* 16300 */;
import _mod16301 from "module_16301" /* 16301 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16292(arg0)) {
    if (!_mod16294(arg0)) {
      let str = arg1;
      const tmp4 = _mod16297(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16300(tmp4, arg0, str);
        if (_mod16292(tmp5)) {
          if (!_mod16294(tmp5)) {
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
        return _mod16301(arg0, str2);
      }
    }
  }
  return arg0;
};