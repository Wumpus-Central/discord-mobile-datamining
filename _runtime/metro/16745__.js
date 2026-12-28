// === Module 16745: ? ===

// Module 16745
import withoutSetter from "withoutSetter" /* 16746 */;
import _mod16757 from "module_16757" /* 16757 */;
import _mod16759 from "module_16759" /* 16759 */;
import _mod16762 from "module_16762" /* 16762 */;
import _mod16765 from "module_16765" /* 16765 */;
import _mod16766 from "module_16766" /* 16766 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16757(arg0)) {
    if (!_mod16759(arg0)) {
      let str = arg1;
      const tmp4 = _mod16762(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16765(tmp4, arg0, str);
        if (_mod16757(tmp5)) {
          if (!_mod16759(tmp5)) {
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
        return _mod16766(arg0, str2);
      }
    }
  }
  return arg0;
};