// === Module 16395: ? ===

// Module 16395
import _mod16386 from "module_16386" /* 16386 */;
import _mod16387 from "module_16387" /* 16387 */;
import _mod16394 from "module_16394" /* 16394 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16387(toString)) {
      const tmp4 = _mod16394(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16386;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16387(valueOf)) {
    const tmp8 = _mod16394(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16386;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16387(toString2)) {
      const tmp10 = _mod16394(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16386;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};