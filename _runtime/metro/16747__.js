// === Module 16747: ? ===

// Module 16747
import _mod16738 from "module_16738" /* 16738 */;
import _mod16739 from "module_16739" /* 16739 */;
import _mod16746 from "module_16746" /* 16746 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16739(toString)) {
      const tmp4 = _mod16746(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16738;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16739(valueOf)) {
    const tmp8 = _mod16746(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16738;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16739(toString2)) {
      const tmp10 = _mod16746(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16738;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};