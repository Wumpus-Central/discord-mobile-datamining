// _runtime/metro/16745__.js
import _mod16736 from "16736__.js";
import _mod16737 from "16737__.js";
import _mod16744 from "16744__.js";

export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16737(toString)) {
      const tmp4 = _mod16744(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16736;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16737(valueOf)) {
    const tmp8 = _mod16744(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16736;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16737(toString2)) {
      const tmp10 = _mod16744(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16736;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};
