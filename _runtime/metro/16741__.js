// _runtime/metro/16741__.js
import _mod16713 from "16713__.js";
import _mod16739 from "16739__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16713[arg0];
    let tmp8;
    if (_mod16739(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16713[arg0];
    if (tmp3) {
      tmp3 = _mod16713[arg0][arg1];
    }
  }
  return tmp3;
};
