// === Module 16894: ? ===

// Module 16894
import withoutSetter from "withoutSetter" /* 16895 */;
import _mod16906 from "module_16906" /* 16906 */;
import _mod16908 from "module_16908" /* 16908 */;
import _mod16911 from "module_16911" /* 16911 */;
import _mod16914 from "module_16914" /* 16914 */;
import _mod16915 from "module_16915" /* 16915 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16906(arg0)) {
    if (!_mod16908(arg0)) {
      let str = arg1;
      const tmp4 = _mod16911(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16914(tmp4, arg0, str);
        if (_mod16906(tmp5)) {
          if (!_mod16908(tmp5)) {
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
        return _mod16915(arg0, str2);
      }
    }
  }
  return arg0;
};