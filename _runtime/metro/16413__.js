// === Module 16413: ? ===

// Module 16413
import withoutSetter from "withoutSetter" /* 16414 */;
import _mod16425 from "module_16425" /* 16425 */;
import _mod16427 from "module_16427" /* 16427 */;
import _mod16430 from "module_16430" /* 16430 */;
import _mod16433 from "module_16433" /* 16433 */;
import _mod16434 from "module_16434" /* 16434 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16425(arg0)) {
    if (!_mod16427(arg0)) {
      let str = arg1;
      const tmp4 = _mod16430(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16433(tmp4, arg0, str);
        if (_mod16425(tmp5)) {
          if (!_mod16427(tmp5)) {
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
        return _mod16434(arg0, str2);
      }
    }
  }
  return arg0;
};