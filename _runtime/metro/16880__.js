// === Module 16880: ? ===

// Module 16880
import withoutSetter from "withoutSetter" /* 16881 */;
import _mod16892 from "module_16892" /* 16892 */;
import _mod16894 from "module_16894" /* 16894 */;
import _mod16897 from "module_16897" /* 16897 */;
import _mod16900 from "module_16900" /* 16900 */;
import _mod16901 from "module_16901" /* 16901 */;

let closure_3 = withoutSetter("toPrimitive");

export default (arg0, arg1) => {
  if (_mod16892(arg0)) {
    if (!_mod16894(arg0)) {
      let str = arg1;
      const tmp4 = _mod16897(arg0, closure_3);
      if (tmp4) {
        if (undefined === str) {
          str = "default";
        }
        const tmp5 = _mod16900(tmp4, arg0, str);
        if (_mod16892(tmp5)) {
          if (!_mod16894(tmp5)) {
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
        return _mod16901(arg0, str2);
      }
    }
  }
  return arg0;
};