// === Module 16416: ? ===

// Module 16416
import _mod16360 from "module_16360" /* 16360 */;
import _mod16385 from "module_16385" /* 16385 */;
import _mod16413 from "module_16413" /* 16413 */;
import _mod16417 from "module_16417" /* 16417 */;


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
  if (_mod16385(value)) {
    _mod16417(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16360(arg1, value);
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
        _mod16413.f(arg0, arg1, obj2);
        const tmp3Result = _mod16413;
      }
    } catch (err) {
    }
  }
  return arg0;
};