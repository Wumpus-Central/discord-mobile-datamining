// === Module 16924: ? ===

// Module 16924
import _mod16868 from "module_16868" /* 16868 */;
import _mod16893 from "module_16893" /* 16893 */;
import _mod16921 from "module_16921" /* 16921 */;
import _mod16925 from "module_16925" /* 16925 */;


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
  if (_mod16893(value)) {
    _mod16925(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16868(arg1, value);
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
        _mod16921.f(arg0, arg1, obj2);
        const tmp3Result = _mod16921;
      }
    } catch (err) {
    }
  }
  return arg0;
};