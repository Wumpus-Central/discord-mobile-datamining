// === Module 16139: ? ===

// Module 16139
import _mod16083 from "module_16083" /* 16083 */;
import _mod16108 from "module_16108" /* 16108 */;
import _mod16136 from "module_16136" /* 16136 */;
import _mod16140 from "module_16140" /* 16140 */;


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
  if (_mod16108(value)) {
    _mod16140(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16083(arg1, value);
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
        _mod16136.f(arg0, arg1, obj2);
        const tmp3Result = _mod16136;
      }
    } catch (err) {
    }
  }
  return arg0;
};