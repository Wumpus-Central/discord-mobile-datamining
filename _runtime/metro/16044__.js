// === Module 16044: ? ===

// Module 16044
import _mod16035 from "module_16035" /* 16035 */;
import _mod16036 from "module_16036" /* 16036 */;
import _mod16043 from "module_16043" /* 16043 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16036(toString)) {
      const tmp4 = _mod16043(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16035;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16036(valueOf)) {
    const tmp8 = _mod16043(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16035;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16036(toString2)) {
      const tmp10 = _mod16043(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16035;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};