// === Module 15774: ? ===

// Module 15774
import _mod15765 from "module_15765" /* 15765 */;
import _mod15766 from "module_15766" /* 15766 */;
import _mod15773 from "module_15773" /* 15773 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod15766(toString)) {
      const tmp4 = _mod15773(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod15765;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod15766(valueOf)) {
    const tmp8 = _mod15773(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod15765;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod15766(toString2)) {
      const tmp10 = _mod15773(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod15765;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};