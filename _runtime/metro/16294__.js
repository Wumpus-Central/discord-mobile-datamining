// _runtime/metro/16294__.js
import _mod16266 from "16266__.js";
import _mod16292 from "16292__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16266[arg0];
    let tmp8;
    if (_mod16292(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16266[arg0];
    if (tmp3) {
      tmp3 = _mod16266[arg0][arg1];
    }
  }
  return tmp3;
};
