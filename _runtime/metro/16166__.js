// _runtime/metro/16166__.js
import _mod16138 from "16138__.js";
import _mod16164 from "16164__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16138[arg0];
    let tmp8;
    if (_mod16164(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16138[arg0];
    if (tmp3) {
      tmp3 = _mod16138[arg0][arg1];
    }
  }
  return tmp3;
};
