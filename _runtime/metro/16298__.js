// _runtime/metro/16298__.js
import _mod16270 from "16270__.js";
import _mod16296 from "16296__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16270[arg0];
    let tmp8;
    if (_mod16296(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16270[arg0];
    if (tmp3) {
      tmp3 = _mod16270[arg0][arg1];
    }
  }
  return tmp3;
};
