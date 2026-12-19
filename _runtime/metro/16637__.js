// _runtime/metro/16637__.js
import _mod16581 from "16581__.js";
import _mod16606 from "16606__.js";
import _mod16634 from "16634__.js";
import _mod16638 from "16638__.js";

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
  if (_mod16606(value)) {
    _mod16638(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16581(arg1, value);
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
        _mod16634.f(arg0, arg1, obj2);
        const tmp3Result = _mod16634;
      }
    } catch (err) {}
  }
  return arg0;
};
