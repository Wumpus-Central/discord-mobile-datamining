// === Module 16359: ? ===

// Module 16359
import withoutSetter from "withoutSetter" /* 16360 */;
import _mod16371 from "module_16371" /* 16371 */;
import _mod16373 from "module_16373" /* 16373 */;
import _mod16376 from "module_16376" /* 16376 */;
import _mod16379 from "module_16379" /* 16379 */;
import _mod16380 from "module_16380" /* 16380 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16371(arg0)) {
    if (!_mod16373(arg0)) {
      let str = arg1;
      const tmp4 = _mod16376(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16379(tmp4, arg0, str);
        if (_mod16371(tmp5)) {
          if (!_mod16373(tmp5)) {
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
        return _mod16380(arg0, str2);
      }
    }
  }
  return arg0;
};