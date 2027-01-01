// === Module 16938: ? ===

// Module 16938
import _mod16882 from "module_16882" /* 16882 */;
import _mod16907 from "module_16907" /* 16907 */;
import _mod16935 from "module_16935" /* 16935 */;
import _mod16939 from "module_16939" /* 16939 */;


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
  if (_mod16907(value)) {
    _mod16939(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16882(arg1, value);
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
        _mod16935.f(arg0, arg1, obj2);
        const tmp3Result = _mod16935;
      }
    } catch (err) {
    }
  }
  return arg0;
};