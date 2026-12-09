// === Module 16191: ? ===

// Module 16191
import withoutSetter from "withoutSetter" /* 16192 */;
import _mod16203 from "module_16203" /* 16203 */;
import _mod16205 from "module_16205" /* 16205 */;
import _mod16208 from "module_16208" /* 16208 */;
import _mod16211 from "module_16211" /* 16211 */;
import _mod16212 from "module_16212" /* 16212 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16203(arg0)) {
    if (!_mod16205(arg0)) {
      let str = arg1;
      const tmp4 = _mod16208(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16211(tmp4, arg0, str);
        if (_mod16203(tmp5)) {
          if (!_mod16205(tmp5)) {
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
        return _mod16212(arg0, str2);
      }
    }
  }
  return arg0;
};