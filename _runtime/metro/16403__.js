// _runtime/metro/16403__.js
import _mod16347 from "16347__.js";
import _mod16372 from "16372__.js";
import _mod16400 from "16400__.js";
import _mod16404 from "16404__.js";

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
  if (_mod16372(value)) {
    _mod16404(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16347(arg1, value);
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
        _mod16400.f(arg0, arg1, obj2);
        const tmp3Result = _mod16400;
      }
    } catch (err) {}
  }
  return arg0;
};
