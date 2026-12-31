// _runtime/metro/16895__.js
import _mod16867 from "16867__.js";
import _mod16893 from "16893__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16867[arg0];
    let tmp8;
    if (_mod16893(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16867[arg0];
    if (tmp3) {
      tmp3 = _mod16867[arg0][arg1];
    }
  }
  return tmp3;
};
