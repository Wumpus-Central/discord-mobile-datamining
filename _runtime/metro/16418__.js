// === Module 16418: ? ===

// Module 16418
import _mod16362 from "module_16362" /* 16362 */;
import _mod16387 from "module_16387" /* 16387 */;
import _mod16415 from "module_16415" /* 16415 */;
import _mod16419 from "module_16419" /* 16419 */;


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
  if (_mod16387(value)) {
    _mod16419(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16362(arg1, value);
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
        _mod16415.f(arg0, arg1, obj2);
        const tmp3Result = _mod16415;
      }
    } catch (err) {
    }
  }
  return arg0;
};