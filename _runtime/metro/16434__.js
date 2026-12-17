// _runtime/metro/16434__.js
import _mod16425 from "16425__.js";
import _mod16426 from "16426__.js";
import _mod16433 from "16433__.js";

export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16426(toString)) {
      const tmp4 = _mod16433(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16425;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16426(valueOf)) {
    const tmp8 = _mod16433(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16425;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16426(toString2)) {
      const tmp10 = _mod16433(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16425;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};
