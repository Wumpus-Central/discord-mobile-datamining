// === Module 15944: ? ===

// Module 15944
import _mod15888 from "module_15888" /* 15888 */;
import _mod15913 from "module_15913" /* 15913 */;
import _mod15941 from "module_15941" /* 15941 */;
import _mod15945 from "module_15945" /* 15945 */;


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
  if (_mod15913(value)) {
    _mod15945(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod15888(arg1, value);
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
        _mod15941.f(arg0, arg1, obj2);
        const tmp3Result = _mod15941;
      }
    } catch (err) {
    }
  }
  return arg0;
};