// _runtime/metro/16757__.js
import _mod16748 from "16748__.js";
import _mod16749 from "16749__.js";
import _mod16756 from "16756__.js";

export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16749(toString)) {
      const tmp4 = _mod16756(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16748;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16749(valueOf)) {
    const tmp8 = _mod16756(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16748;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16749(toString2)) {
      const tmp10 = _mod16756(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16748;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};
