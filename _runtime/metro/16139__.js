// _runtime/metro/16139__.js
import _mod16083 from "16083__.js";
import _mod16108 from "16108__.js";
import _mod16136 from "16136__.js";
import _mod16140 from "16140__.js";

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
  if (_mod16108(value)) {
    _mod16140(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16083(arg1, value);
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
        _mod16136.f(arg0, arg1, obj2);
        const tmp3Result = _mod16136;
      }
    } catch (err) {}
  }
  return arg0;
};
