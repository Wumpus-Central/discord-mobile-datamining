// === Module 16233: ? ===

// Module 16233
import withoutSetter from "withoutSetter" /* 16234 */;
import _mod16245 from "module_16245" /* 16245 */;
import _mod16247 from "module_16247" /* 16247 */;
import _mod16250 from "module_16250" /* 16250 */;
import _mod16253 from "module_16253" /* 16253 */;
import _mod16254 from "module_16254" /* 16254 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16245(arg0)) {
    if (!_mod16247(arg0)) {
      let str = arg1;
      const tmp4 = _mod16250(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16253(tmp4, arg0, str);
        if (_mod16245(tmp5)) {
          if (!_mod16247(tmp5)) {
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
        return _mod16254(arg0, str2);
      }
    }
  }
  return arg0;
};