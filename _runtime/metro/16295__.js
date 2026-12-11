// _runtime/metro/16295__.js
import _mod16239 from "16239__.js";
import _mod16264 from "16264__.js";
import _mod16292 from "16292__.js";
import _mod16296 from "16296__.js";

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
  if (_mod16264(value)) {
    _mod16296(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16239(arg1, value);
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
        _mod16292.f(arg0, arg1, obj2);
        const tmp3Result = _mod16292;
      }
    } catch (err) {}
  }
  return arg0;
};
