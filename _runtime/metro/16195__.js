// === Module 16195: ? ===

// Module 16195
import _mod16139 from "module_16139" /* 16139 */;
import _mod16164 from "module_16164" /* 16164 */;
import _mod16192 from "module_16192" /* 16192 */;
import _mod16196 from "module_16196" /* 16196 */;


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
  if (_mod16164(value)) {
    _mod16196(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16139(arg1, value);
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
        _mod16192.f(arg0, arg1, obj2);
        const tmp3Result = _mod16192;
      }
    } catch (err) {
    }
  }
  return arg0;
};