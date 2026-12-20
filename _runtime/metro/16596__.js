// === Module 16596: ? ===

// Module 16596
import withoutSetter from "withoutSetter" /* 16597 */;
import _mod16608 from "module_16608" /* 16608 */;
import _mod16610 from "module_16610" /* 16610 */;
import _mod16613 from "module_16613" /* 16613 */;
import _mod16616 from "module_16616" /* 16616 */;
import _mod16617 from "module_16617" /* 16617 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16608(arg0)) {
    if (!_mod16610(arg0)) {
      let str = arg1;
      const tmp4 = _mod16613(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16616(tmp4, arg0, str);
        if (_mod16608(tmp5)) {
          if (!_mod16610(tmp5)) {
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
        return _mod16617(arg0, str2);
      }
    }
  }
  return arg0;
};