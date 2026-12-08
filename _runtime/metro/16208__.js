// _runtime/metro/16208__.js
import _mod16152 from "16152__.js";
import _mod16177 from "16177__.js";
import _mod16205 from "16205__.js";
import _mod16209 from "16209__.js";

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
  if (_mod16177(value)) {
    _mod16209(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16152(arg1, value);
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
        _mod16205.f(arg0, arg1, obj2);
        const tmp3Result = _mod16205;
      }
    } catch (err) {}
  }
  return arg0;
};
