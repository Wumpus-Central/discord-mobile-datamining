// _runtime/metro/16374__.js
import _mod16346 from "16346__.js";
import _mod16372 from "16372__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16346[arg0];
    let tmp8;
    if (_mod16372(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16346[arg0];
    if (tmp3) {
      tmp3 = _mod16346[arg0][arg1];
    }
  }
  return tmp3;
};
