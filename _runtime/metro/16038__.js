// _runtime/metro/16038__.js
import _mod16010 from "16010__.js";
import _mod16036 from "16036__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16010[arg0];
    let tmp8;
    if (_mod16036(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16010[arg0];
    if (tmp3) {
      tmp3 = _mod16010[arg0][arg1];
    }
  }
  return tmp3;
};
