// === Module 16726: ? ===

// Module 16726
import withoutSetter from "withoutSetter" /* 16727 */;
import _mod16738 from "module_16738" /* 16738 */;
import _mod16740 from "module_16740" /* 16740 */;
import _mod16743 from "module_16743" /* 16743 */;
import _mod16746 from "module_16746" /* 16746 */;
import _mod16747 from "module_16747" /* 16747 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16738(arg0)) {
    if (!_mod16740(arg0)) {
      let str = arg1;
      const tmp4 = _mod16743(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16746(tmp4, arg0, str);
        if (_mod16738(tmp5)) {
          if (!_mod16740(tmp5)) {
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
        return _mod16747(arg0, str2);
      }
    }
  }
  return arg0;
};