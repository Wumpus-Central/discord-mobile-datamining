// === Module 16796: ? ===

// Module 16796
import withoutSetter from "withoutSetter" /* 16797 */;
import _mod16808 from "module_16808" /* 16808 */;
import _mod16810 from "module_16810" /* 16810 */;
import _mod16813 from "module_16813" /* 16813 */;
import _mod16816 from "module_16816" /* 16816 */;
import _mod16817 from "module_16817" /* 16817 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16808(arg0)) {
    if (!_mod16810(arg0)) {
      let str = arg1;
      const tmp4 = _mod16813(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16816(tmp4, arg0, str);
        if (_mod16808(tmp5)) {
          if (!_mod16810(tmp5)) {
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
        return _mod16817(arg0, str2);
      }
    }
  }
  return arg0;
};