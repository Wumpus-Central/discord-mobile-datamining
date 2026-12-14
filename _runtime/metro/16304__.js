// === Module 16304: ? ===

// Module 16304
import _mod16295 from "module_16295" /* 16295 */;
import _mod16296 from "module_16296" /* 16296 */;
import _mod16303 from "module_16303" /* 16303 */;


export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16296(toString)) {
      const tmp4 = _mod16303(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16295;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16296(valueOf)) {
    const tmp8 = _mod16303(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16295;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16296(toString2)) {
      const tmp10 = _mod16303(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16295;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};