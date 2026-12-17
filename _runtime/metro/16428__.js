// _runtime/metro/16428__.js
import _mod16400 from "16400__.js";
import _mod16426 from "16426__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16400[arg0];
    let tmp8;
    if (_mod16426(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16400[arg0];
    if (tmp3) {
      tmp3 = _mod16400[arg0][arg1];
    }
  }
  return tmp3;
};
