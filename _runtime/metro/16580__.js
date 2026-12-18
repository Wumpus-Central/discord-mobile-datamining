// === Module 16580: ? ===

// Module 16580
import _mod16524 from "module_16524" /* 16524 */;
import _mod16549 from "module_16549" /* 16549 */;
import _mod16577 from "module_16577" /* 16577 */;
import _mod16581 from "module_16581" /* 16581 */;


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
  if (_mod16549(value)) {
    _mod16581(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16524(arg1, value);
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
        _mod16577.f(arg0, arg1, obj2);
        const tmp3Result = _mod16577;
      }
    } catch (err) {
    }
  }
  return arg0;
};