// === Module 16457: ? ===

// Module 16457
import _mod16401 from "module_16401" /* 16401 */;
import _mod16426 from "module_16426" /* 16426 */;
import _mod16454 from "module_16454" /* 16454 */;
import _mod16458 from "module_16458" /* 16458 */;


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
  if (_mod16426(value)) {
    _mod16458(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16401(arg1, value);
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
        _mod16454.f(arg0, arg1, obj2);
        const tmp3Result = _mod16454;
      }
    } catch (err) {
    }
  }
  return arg0;
};