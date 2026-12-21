// _runtime/metro/16622__.js
import _mod16613 from "16613__.js";
import _mod16614 from "16614__.js";
import _mod16621 from "16621__.js";

export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16614(toString)) {
      const tmp4 = _mod16621(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16613;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16614(valueOf)) {
    const tmp8 = _mod16621(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16613;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16614(toString2)) {
      const tmp10 = _mod16621(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16613;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};
