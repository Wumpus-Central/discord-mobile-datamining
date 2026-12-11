// === Module 16272: ? ===

// Module 16272
import _mod16263 from "module_16263" /* 16263 */;
import _mod16264 from "module_16264" /* 16264 */;
import _mod16271 from "module_16271" /* 16271 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16264(toString)) {
      const tmp4 = _mod16271(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16263;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16264(valueOf)) {
    const tmp8 = _mod16271(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16263;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16264(toString2)) {
      const tmp10 = _mod16271(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16263;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};