// _runtime/metro/16780__.js
import _mod16724 from "16724__.js";
import _mod16749 from "16749__.js";
import _mod16777 from "16777__.js";
import _mod16781 from "16781__.js";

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
  if (_mod16749(value)) {
    _mod16781(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16724(arg1, value);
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
        _mod16777.f(arg0, arg1, obj2);
        const tmp3Result = _mod16777;
      }
    } catch (err) {}
  }
  return arg0;
};
