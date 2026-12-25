// === Module 16781: ? ===

// Module 16781
import _mod16725 from "module_16725" /* 16725 */;
import _mod16750 from "module_16750" /* 16750 */;
import _mod16778 from "module_16778" /* 16778 */;
import _mod16782 from "module_16782" /* 16782 */;


export default (arg0, arg1, value, arg3) => {
  let obj = arg3;
  if (!arg3) {
    obj = {};
  }
  let flag = obj.enumerable;
  let name = arg1;
  if (undefined !== obj.name) {
    name = obj.name;
  }
  if (_mod16750(value)) {
    _mod16782(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16725(arg1, value);
    }
  } else {
    try {
      if (obj.unsafe) {
        if (arg0[arg1]) {
          flag = true;
        }
      } else {
        delete tmp[tmp2];
      }
      if (flag) {
        arg0[arg1] = value;
      } else {
        const obj2 = { value, enumerable: false, configurable: !obj.nonConfigurable, writable: !obj.nonWritable };
        _mod16778.f(arg0, arg1, obj2);
        const tmp3Result = _mod16778;
      }
    } catch (err) {
    }
  }
  return arg0;
};