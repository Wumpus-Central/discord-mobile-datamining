// _runtime/metro/16116__.js
import _mod16107 from "16107__.js";
import _mod16108 from "16108__.js";
import _mod16115 from "16115__.js";

export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16108(toString)) {
      const tmp4 = _mod16115(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16107;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16108(valueOf)) {
    const tmp8 = _mod16115(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16107;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16108(toString2)) {
      const tmp10 = _mod16115(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16107;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};
