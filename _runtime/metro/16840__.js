// === Module 16840: ? ===

// Module 16840
import _mod16784 from "module_16784" /* 16784 */;
import _mod16809 from "module_16809" /* 16809 */;
import _mod16837 from "module_16837" /* 16837 */;
import _mod16841 from "module_16841" /* 16841 */;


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
  if (_mod16809(value)) {
    _mod16841(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16784(arg1, value);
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
        _mod16837.f(arg0, arg1, obj2);
        const tmp3Result = _mod16837;
      }
    } catch (err) {
    }
  }
  return arg0;
};