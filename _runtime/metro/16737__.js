// === Module 16737: ? ===

// Module 16737
import withoutSetter from "withoutSetter" /* 16738 */;
import _mod16749 from "module_16749" /* 16749 */;
import _mod16751 from "module_16751" /* 16751 */;
import _mod16754 from "module_16754" /* 16754 */;
import _mod16757 from "module_16757" /* 16757 */;
import _mod16758 from "module_16758" /* 16758 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16749(arg0)) {
    if (!_mod16751(arg0)) {
      let str = arg1;
      const tmp4 = _mod16754(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16757(tmp4, arg0, str);
        if (_mod16749(tmp5)) {
          if (!_mod16751(tmp5)) {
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
        return _mod16758(arg0, str2);
      }
    }
  }
  return arg0;
};