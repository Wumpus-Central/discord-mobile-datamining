// _runtime/metro/16874__.js
import _mod16846 from "16846__.js";
import _mod16872 from "16872__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16846[arg0];
    let tmp8;
    if (_mod16872(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16846[arg0];
    if (tmp3) {
      tmp3 = _mod16846[arg0][arg1];
    }
  }
  return tmp3;
};
