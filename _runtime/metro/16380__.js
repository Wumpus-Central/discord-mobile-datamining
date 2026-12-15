// === Module 16380: ? ===

// Module 16380
import _mod16371 from "module_16371" /* 16371 */;
import _mod16372 from "module_16372" /* 16372 */;
import _mod16379 from "module_16379" /* 16379 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16372(toString)) {
      const tmp4 = _mod16379(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16371;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16372(valueOf)) {
    const tmp8 = _mod16379(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16371;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16372(toString2)) {
      const tmp10 = _mod16379(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16371;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};