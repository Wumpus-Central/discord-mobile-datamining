// === Module 16943: ? ===

// Module 16943
import _mod16887 from "module_16887" /* 16887 */;
import _mod16912 from "module_16912" /* 16912 */;
import _mod16940 from "module_16940" /* 16940 */;
import _mod16944 from "module_16944" /* 16944 */;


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
  if (_mod16912(value)) {
    _mod16944(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16887(arg1, value);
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
        _mod16940.f(arg0, arg1, obj2);
        const tmp3Result = _mod16940;
      }
    } catch (err) {
    }
  }
  return arg0;
};