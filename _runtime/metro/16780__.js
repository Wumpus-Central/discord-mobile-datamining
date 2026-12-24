// === Module 16780: ? ===

// Module 16780
import _mod16724 from "module_16724" /* 16724 */;
import _mod16749 from "module_16749" /* 16749 */;
import _mod16777 from "module_16777" /* 16777 */;
import _mod16781 from "module_16781" /* 16781 */;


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
  if (_mod16749(value)) {
    _mod16781(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16724(arg1, value);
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
        _mod16777.f(arg0, arg1, obj2);
        const tmp3Result = _mod16777;
      }
    } catch (err) {
    }
  }
  return arg0;
};