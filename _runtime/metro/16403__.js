// === Module 16403: ? ===

// Module 16403
import _mod16347 from "module_16347" /* 16347 */;
import _mod16372 from "module_16372" /* 16372 */;
import _mod16400 from "module_16400" /* 16400 */;
import _mod16404 from "module_16404" /* 16404 */;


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
  if (_mod16372(value)) {
    _mod16404(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16347(arg1, value);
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
        _mod16400.f(arg0, arg1, obj2);
        const tmp3Result = _mod16400;
      }
    } catch (err) {
    }
  }
  return arg0;
};