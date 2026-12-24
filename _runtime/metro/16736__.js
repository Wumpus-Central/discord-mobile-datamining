// === Module 16736: ? ===

// Module 16736
import withoutSetter from "withoutSetter" /* 16737 */;
import _mod16748 from "module_16748" /* 16748 */;
import _mod16750 from "module_16750" /* 16750 */;
import _mod16753 from "module_16753" /* 16753 */;
import _mod16756 from "module_16756" /* 16756 */;
import _mod16757 from "module_16757" /* 16757 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16748(arg0)) {
    if (!_mod16750(arg0)) {
      let str = arg1;
      const tmp4 = _mod16753(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16756(tmp4, arg0, str);
        if (_mod16748(tmp5)) {
          if (!_mod16750(tmp5)) {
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
        return _mod16757(arg0, str2);
      }
    }
  }
  return arg0;
};