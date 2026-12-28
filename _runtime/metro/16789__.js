// === Module 16789: ? ===

// Module 16789
import _mod16733 from "module_16733" /* 16733 */;
import _mod16758 from "module_16758" /* 16758 */;
import _mod16786 from "module_16786" /* 16786 */;
import _mod16790 from "module_16790" /* 16790 */;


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
  if (_mod16758(value)) {
    _mod16790(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16733(arg1, value);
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
        _mod16786.f(arg0, arg1, obj2);
        const tmp3Result = _mod16786;
      }
    } catch (err) {
    }
  }
  return arg0;
};