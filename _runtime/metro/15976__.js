// _runtime/metro/15976__.js
import _mod15967 from "15967__.js";
import _mod15968 from "15968__.js";
import _mod15975 from "15975__.js";

export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod15968(toString)) {
      const tmp4 = _mod15975(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod15967;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod15968(valueOf)) {
    const tmp8 = _mod15975(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod15967;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod15968(toString2)) {
      const tmp10 = _mod15975(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod15967;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};
