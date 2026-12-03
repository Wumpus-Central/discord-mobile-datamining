// === Module 15900: ? ===

// Module 15900
import withoutSetter from "withoutSetter" /* 15901 */;
import _mod15912 from "module_15912" /* 15912 */;
import _mod15914 from "module_15914" /* 15914 */;
import _mod15917 from "module_15917" /* 15917 */;
import _mod15920 from "module_15920" /* 15920 */;
import _mod15921 from "module_15921" /* 15921 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod15912(arg0)) {
    if (!_mod15914(arg0)) {
      let str = arg1;
      const tmp4 = _mod15917(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod15920(tmp4, arg0, str);
        if (_mod15912(tmp5)) {
          if (!_mod15914(tmp5)) {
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
        return _mod15921(arg0, str2);
      }
    }
  }
  return arg0;
};