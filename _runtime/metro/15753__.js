// === Module 15753: ? ===

// Module 15753
import withoutSetter from "withoutSetter" /* 15754 */;
import _mod15765 from "module_15765" /* 15765 */;
import _mod15767 from "module_15767" /* 15767 */;
import _mod15770 from "module_15770" /* 15770 */;
import _mod15773 from "module_15773" /* 15773 */;
import _mod15774 from "module_15774" /* 15774 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod15765(arg0)) {
    if (!_mod15767(arg0)) {
      let str = arg1;
      const tmp4 = _mod15770(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod15773(tmp4, arg0, str);
        if (_mod15765(tmp5)) {
          if (!_mod15767(tmp5)) {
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
        return _mod15774(arg0, str2);
      }
    }
  }
  return arg0;
};