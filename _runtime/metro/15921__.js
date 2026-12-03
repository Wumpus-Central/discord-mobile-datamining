// _runtime/metro/15921__.js
import _mod15912 from "15912__.js";
import _mod15913 from "15913__.js";
import _mod15920 from "15920__.js";

export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod15913(toString)) {
      const tmp4 = _mod15920(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod15912;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod15913(valueOf)) {
    const tmp8 = _mod15920(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod15912;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod15913(toString2)) {
      const tmp10 = _mod15920(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod15912;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};
