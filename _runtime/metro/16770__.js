// === Module 16770: ? ===

// Module 16770
import _mod16714 from "module_16714" /* 16714 */;
import _mod16739 from "module_16739" /* 16739 */;
import _mod16767 from "module_16767" /* 16767 */;
import _mod16771 from "module_16771" /* 16771 */;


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
  if (_mod16739(value)) {
    _mod16771(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16714(arg1, value);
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
        _mod16767.f(arg0, arg1, obj2);
        const tmp3Result = _mod16767;
      }
    } catch (err) {
    }
  }
  return arg0;
};