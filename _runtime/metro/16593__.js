// === Module 16593: ? ===

// Module 16593
import withoutSetter from "withoutSetter" /* 16594 */;
import _mod16605 from "module_16605" /* 16605 */;
import _mod16607 from "module_16607" /* 16607 */;
import _mod16610 from "module_16610" /* 16610 */;
import _mod16613 from "module_16613" /* 16613 */;
import _mod16614 from "module_16614" /* 16614 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16605(arg0)) {
    if (!_mod16607(arg0)) {
      let str = arg1;
      const tmp4 = _mod16610(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16613(tmp4, arg0, str);
        if (_mod16605(tmp5)) {
          if (!_mod16607(tmp5)) {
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
        return _mod16614(arg0, str2);
      }
    }
  }
  return arg0;
};