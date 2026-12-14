// === Module 16327: ? ===

// Module 16327
import _mod16271 from "module_16271" /* 16271 */;
import _mod16296 from "module_16296" /* 16296 */;
import _mod16324 from "module_16324" /* 16324 */;
import _mod16328 from "module_16328" /* 16328 */;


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
  if (_mod16296(value)) {
    _mod16328(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16271(arg1, value);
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
        _mod16324.f(arg0, arg1, obj2);
        const tmp3Result = _mod16324;
      }
    } catch (err) {
    }
  }
  return arg0;
};