// _runtime/metro/16039__.js
import _mod16011 from "16011__.js";
import _mod16037 from "16037__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16011[arg0];
    let tmp8;
    if (_mod16037(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16011[arg0];
    if (tmp3) {
      tmp3 = _mod16011[arg0][arg1];
    }
  }
  return tmp3;
};
