// _runtime/metro/16938__.js
import _mod16882 from "16882__.js";
import _mod16907 from "16907__.js";
import _mod16935 from "16935__.js";
import _mod16939 from "16939__.js";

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
  if (_mod16907(value)) {
    _mod16939(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16882(arg1, value);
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
        _mod16935.f(arg0, arg1, obj2);
        const tmp3Result = _mod16935;
      }
    } catch (err) {}
  }
  return arg0;
};
