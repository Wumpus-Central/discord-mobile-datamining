// === Module 16920: ? ===

// Module 16920
import _mod16911 from "module_16911" /* 16911 */;
import _mod16912 from "module_16912" /* 16912 */;
import _mod16919 from "module_16919" /* 16919 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16912(toString)) {
      const tmp4 = _mod16919(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16911;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16912(valueOf)) {
    const tmp8 = _mod16919(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16911;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16912(toString2)) {
      const tmp10 = _mod16919(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16911;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};