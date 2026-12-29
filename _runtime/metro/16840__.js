// _runtime/metro/16840__.js
import _mod16784 from "16784__.js";
import _mod16809 from "16809__.js";
import _mod16837 from "16837__.js";
import _mod16841 from "16841__.js";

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
  if (_mod16809(value)) {
    _mod16841(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16784(arg1, value);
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
        _mod16837.f(arg0, arg1, obj2);
        const tmp3Result = _mod16837;
      }
    } catch (err) {}
  }
  return arg0;
};
