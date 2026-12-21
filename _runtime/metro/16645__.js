// === Module 16645: ? ===

// Module 16645
import _mod16589 from "module_16589" /* 16589 */;
import _mod16614 from "module_16614" /* 16614 */;
import _mod16642 from "module_16642" /* 16642 */;
import _mod16646 from "module_16646" /* 16646 */;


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
  if (_mod16614(value)) {
    _mod16646(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16589(arg1, value);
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
        _mod16642.f(arg0, arg1, obj2);
        const tmp3Result = _mod16642;
      }
    } catch (err) {
    }
  }
  return arg0;
};