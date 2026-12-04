// _runtime/metro/16045__.js
import _mod16036 from "16036__.js";
import _mod16037 from "16037__.js";
import _mod16044 from "16044__.js";

export default (arg0, arg1) => {
  if ("string" === arg1) {
    const toString = arg0.toString;
    if (_mod16037(toString)) {
      const tmp4 = _mod16044(toString, arg0);
      if (!tmpResult(tmp4)) {
        return tmp4;
      }
      tmpResult = _mod16036;
    }
  }
  const valueOf = arg0.valueOf;
  if (_mod16037(valueOf)) {
    const tmp8 = _mod16044(valueOf, arg0);
    if (!tmp5Result(tmp8)) {
      return tmp8;
    }
    tmp5Result = _mod16036;
  }
  if ("string" !== arg1) {
    const toString2 = arg0.toString;
    if (_mod16037(toString2)) {
      const tmp10 = _mod16044(toString2, arg0);
      if (!tmp5Result2(tmp10)) {
        return tmp10;
      }
      tmp5Result2 = _mod16036;
    }
  }
  throw new TypeError("Can't convert object to primitive value");
};
