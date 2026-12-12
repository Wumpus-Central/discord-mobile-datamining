// _runtime/metro/16300__.js
import _mod16291 from "16291__.js";
import _mod16292 from "16292__.js";
import _mod16299 from "16299__.js";

export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16292(toString)) {
      const tmp4 = _mod16299(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16291;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16292(valueOf)) {
    const tmp8 = _mod16299(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16291;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16292(toString2)) {
      const tmp10 = _mod16299(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16291;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};
