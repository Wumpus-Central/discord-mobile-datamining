// _runtime/metro/16903__.js
import _mod16847 from "16847__.js";
import _mod16872 from "16872__.js";
import _mod16900 from "16900__.js";
import _mod16904 from "16904__.js";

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
  if (_mod16872(value)) {
    _mod16904(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16847(arg1, value);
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
        _mod16900.f(arg0, arg1, obj2);
        const tmp3Result = _mod16900;
      }
    } catch (err) {}
  }
  return arg0;
};
