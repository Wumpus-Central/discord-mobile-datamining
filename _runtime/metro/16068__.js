// _runtime/metro/16068__.js
import _mod16012 from "16012__.js";
import _mod16037 from "16037__.js";
import _mod16065 from "16065__.js";
import _mod16069 from "16069__.js";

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
  if (_mod16037(value)) {
    _mod16069(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16012(arg1, value);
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
        _mod16065.f(arg0, arg1, obj2);
        const tmp3Result = _mod16065;
      }
    } catch (err) {}
  }
  return arg0;
};
