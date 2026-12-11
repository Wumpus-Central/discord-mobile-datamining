// === Module 16277: ? ===

// Module 16277
import _mod16221 from "module_16221" /* 16221 */;
import _mod16246 from "module_16246" /* 16246 */;
import _mod16274 from "module_16274" /* 16274 */;
import _mod16278 from "module_16278" /* 16278 */;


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
  if (_mod16246(value)) {
    _mod16278(value, name, obj);
  }
  if (obj.global) {
    if (flag) {
      arg0[arg1] = value;
    } else {
      _mod16221(arg1, value);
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
        _mod16274.f(arg0, arg1, obj2);
        const tmp3Result = _mod16274;
      }
    } catch (err) {
    }
  }
  return arg0;
};