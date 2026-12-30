// === Module 16903: ? ===

// Module 16903
import _mod16847 from "module_16847" /* 16847 */;
import _mod16872 from "module_16872" /* 16872 */;
import _mod16900 from "module_16900" /* 16900 */;
import _mod16904 from "module_16904" /* 16904 */;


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
  if (_mod16872(value)) {
    _mod16904(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16847(arg1, value);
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
        _mod16900.f(arg0, arg1, obj2);
        const tmp3Result = _mod16900;
      }
    } catch (err) {
    }
  }
  return arg0;
};