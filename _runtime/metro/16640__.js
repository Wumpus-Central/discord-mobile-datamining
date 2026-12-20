// === Module 16640: ? ===

// Module 16640
import _mod16584 from "module_16584" /* 16584 */;
import _mod16609 from "module_16609" /* 16609 */;
import _mod16637 from "module_16637" /* 16637 */;
import _mod16641 from "module_16641" /* 16641 */;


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
  if (_mod16609(value)) {
    _mod16641(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16584(arg1, value);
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
        _mod16637.f(arg0, arg1, obj2);
        const tmp3Result = _mod16637;
      }
    } catch (err) {
    }
  }
  return arg0;
};