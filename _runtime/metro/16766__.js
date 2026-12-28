// === Module 16766: ? ===

// Module 16766
import _mod16757 from "module_16757" /* 16757 */;
import _mod16758 from "module_16758" /* 16758 */;
import _mod16765 from "module_16765" /* 16765 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16758(toString)) {
      const tmp4 = _mod16765(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16757;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16758(valueOf)) {
    const tmp8 = _mod16765(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16757;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16758(toString2)) {
      const tmp10 = _mod16765(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16757;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};