// === Module 16301: ? ===

// Module 16301
import _mod16292 from "module_16292" /* 16292 */;
import _mod16293 from "module_16293" /* 16293 */;
import _mod16300 from "module_16300" /* 16300 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16293(toString)) {
      const tmp4 = _mod16300(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16292;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16293(valueOf)) {
    const tmp8 = _mod16300(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16292;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16293(toString2)) {
      const tmp10 = _mod16300(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16292;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};