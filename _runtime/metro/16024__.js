// === Module 16024: ? ===

// Module 16024
import withoutSetter from "withoutSetter" /* 16025 */;
import _mod16036 from "module_16036" /* 16036 */;
import _mod16038 from "module_16038" /* 16038 */;
import _mod16041 from "module_16041" /* 16041 */;
import _mod16044 from "module_16044" /* 16044 */;
import _mod16045 from "module_16045" /* 16045 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16036(arg0)) {
    if (!_mod16038(arg0)) {
      let str = arg1;
      const tmp4 = _mod16041(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16044(tmp4, arg0, str);
        if (_mod16036(tmp5)) {
          if (!_mod16038(tmp5)) {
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
        return _mod16045(arg0, str2);
      }
    }
  }
  return arg0;
};