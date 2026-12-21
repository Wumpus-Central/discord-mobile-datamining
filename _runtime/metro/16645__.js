// _runtime/metro/16645__.js
import _mod16589 from "16589__.js";
import _mod16614 from "16614__.js";
import _mod16642 from "16642__.js";
import _mod16646 from "16646__.js";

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
  if (_mod16614(value)) {
    _mod16646(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16589(arg1, value);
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
        _mod16642.f(arg0, arg1, obj2);
        const tmp3Result = _mod16642;
      }
    } catch (err) {}
  }
  return arg0;
};
