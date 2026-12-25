// _runtime/metro/16752__.js
import _mod16724 from "16724__.js";
import _mod16750 from "16750__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16724[arg0];
    let tmp8;
    if (_mod16750(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16724[arg0];
    if (tmp3) {
      tmp3 = _mod16724[arg0][arg1];
    }
  }
  return tmp3;
};
