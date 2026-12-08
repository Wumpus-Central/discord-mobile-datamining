// === Module 16208: ? ===

// Module 16208
import _mod16152 from "module_16152" /* 16152 */;
import _mod16177 from "module_16177" /* 16177 */;
import _mod16205 from "module_16205" /* 16205 */;
import _mod16209 from "module_16209" /* 16209 */;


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
  if (_mod16177(value)) {
    _mod16209(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16152(arg1, value);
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
        _mod16205.f(arg0, arg1, obj2);
        const tmp3Result = _mod16205;
      }
    } catch (err) {
    }
  }
  return arg0;
};