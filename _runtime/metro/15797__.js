// === Module 15797: ? ===

// Module 15797
import _mod15741 from "module_15741" /* 15741 */;
import _mod15766 from "module_15766" /* 15766 */;
import _mod15794 from "module_15794" /* 15794 */;
import _mod15798 from "module_15798" /* 15798 */;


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
  if (_mod15766(value)) {
    _mod15798(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod15741(arg1, value);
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
        _mod15794.f(arg0, arg1, obj2);
        const tmp3Result = _mod15794;
      }
    } catch (err) {
    }
  }
  return arg0;
};