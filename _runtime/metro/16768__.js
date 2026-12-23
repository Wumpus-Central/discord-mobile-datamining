// _runtime/metro/16768__.js
import _mod16712 from "16712__.js";
import _mod16737 from "16737__.js";
import _mod16765 from "16765__.js";
import _mod16769 from "16769__.js";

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
  if (_mod16737(value)) {
    _mod16769(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16712(arg1, value);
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
        _mod16765.f(arg0, arg1, obj2);
        const tmp3Result = _mod16765;
      }
    } catch (err) {}
  }
  return arg0;
};
