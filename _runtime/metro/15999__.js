// _runtime/metro/15999__.js
import _mod15943 from "15943__.js";
import _mod15968 from "15968__.js";
import _mod15996 from "15996__.js";
import _mod16000 from "16000__.js";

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
  if (_mod15968(value)) {
    _mod16000(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod15943(arg1, value);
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
        _mod15996.f(arg0, arg1, obj2);
        const tmp3Result = _mod15996;
      }
    } catch (err) {}
  }
  return arg0;
};
