// _runtime/metro/15944__.js
import _mod15888 from "15888__.js";
import _mod15913 from "15913__.js";
import _mod15941 from "15941__.js";
import _mod15945 from "15945__.js";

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
  if (_mod15913(value)) {
    _mod15945(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod15888(arg1, value);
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
        _mod15941.f(arg0, arg1, obj2);
        const tmp3Result = _mod15941;
      }
    } catch (err) {}
  }
  return arg0;
};
