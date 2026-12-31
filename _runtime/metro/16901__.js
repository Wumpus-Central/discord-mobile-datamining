// === Module 16901: ? ===

// Module 16901
import _mod16892 from "module_16892" /* 16892 */;
import _mod16893 from "module_16893" /* 16893 */;
import _mod16900 from "module_16900" /* 16900 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16893(toString)) {
      const tmp4 = _mod16900(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16892;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16893(valueOf)) {
    const tmp8 = _mod16900(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16892;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16893(toString2)) {
      const tmp10 = _mod16900(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16892;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};