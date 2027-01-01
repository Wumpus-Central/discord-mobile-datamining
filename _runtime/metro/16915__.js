// === Module 16915: ? ===

// Module 16915
import _mod16906 from "module_16906" /* 16906 */;
import _mod16907 from "module_16907" /* 16907 */;
import _mod16914 from "module_16914" /* 16914 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16907(toString)) {
      const tmp4 = _mod16914(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16906;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16907(valueOf)) {
    const tmp8 = _mod16914(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16906;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16907(toString2)) {
      const tmp10 = _mod16914(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16906;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};