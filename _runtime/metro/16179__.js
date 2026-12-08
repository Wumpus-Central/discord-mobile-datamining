// _runtime/metro/16179__.js
import _mod16151 from "16151__.js";
import _mod16177 from "16177__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16151[arg0];
    let tmp8;
    if (_mod16177(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16151[arg0];
    if (tmp3) {
      tmp3 = _mod16151[arg0][arg1];
    }
  }
  return tmp3;
};
