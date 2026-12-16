// === Module 16374: ? ===

// Module 16374
import withoutSetter from "withoutSetter" /* 16375 */;
import _mod16386 from "module_16386" /* 16386 */;
import _mod16388 from "module_16388" /* 16388 */;
import _mod16391 from "module_16391" /* 16391 */;
import _mod16394 from "module_16394" /* 16394 */;
import _mod16395 from "module_16395" /* 16395 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16386(arg0)) {
    if (!_mod16388(arg0)) {
      let str = arg1;
      const tmp4 = _mod16391(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16394(tmp4, arg0, str);
        if (_mod16386(tmp5)) {
          if (!_mod16388(tmp5)) {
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
        return _mod16395(arg0, str2);
      }
    }
  }
  return arg0;
};