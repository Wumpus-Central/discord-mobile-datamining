// _runtime/metro/16389__.js
import _mod16361 from "16361__.js";
import _mod16387 from "16387__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16361[arg0];
    let tmp8;
    if (_mod16387(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16361[arg0];
    if (tmp3) {
      tmp3 = _mod16361[arg0][arg1];
    }
  }
  return tmp3;
};
