// === Module 16235: ? ===

// Module 16235
import _mod16179 from "module_16179" /* 16179 */;
import _mod16204 from "module_16204" /* 16204 */;
import _mod16232 from "module_16232" /* 16232 */;
import _mod16236 from "module_16236" /* 16236 */;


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
  if (_mod16204(value)) {
    _mod16236(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16179(arg1, value);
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
        _mod16232.f(arg0, arg1, obj2);
        const tmp3Result = _mod16232;
      }
    } catch (err) {
    }
  }
  return arg0;
};