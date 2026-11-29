// _runtime/metro/15768__.js
import _mod15740 from "15740__.js";
import _mod15766 from "15766__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod15740[arg0];
    let tmp8;
    if (_mod15766(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod15740[arg0];
    if (tmp3) {
      tmp3 = _mod15740[arg0][arg1];
    }
  }
  return tmp3;
};
