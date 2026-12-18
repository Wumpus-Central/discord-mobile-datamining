// === Module 16536: ? ===

// Module 16536
import withoutSetter from "withoutSetter" /* 16537 */;
import _mod16548 from "module_16548" /* 16548 */;
import _mod16550 from "module_16550" /* 16550 */;
import _mod16553 from "module_16553" /* 16553 */;
import _mod16556 from "module_16556" /* 16556 */;
import _mod16557 from "module_16557" /* 16557 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16548(arg0)) {
    if (!_mod16550(arg0)) {
      let str = arg1;
      const tmp4 = _mod16553(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16556(tmp4, arg0, str);
        if (_mod16548(tmp5)) {
          if (!_mod16550(tmp5)) {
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
        return _mod16557(arg0, str2);
      }
    }
  }
  return arg0;
};