// _runtime/metro/16580__.js
import _mod16524 from "16524__.js";
import _mod16549 from "16549__.js";
import _mod16577 from "16577__.js";
import _mod16581 from "16581__.js";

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
  if (_mod16549(value)) {
    _mod16581(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16524(arg1, value);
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
        _mod16577.f(arg0, arg1, obj2);
        const tmp3Result = _mod16577;
      }
    } catch (err) {}
  }
  return arg0;
};
