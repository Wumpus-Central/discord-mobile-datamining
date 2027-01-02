// _runtime/metro/16914__.js
import _mod16886 from "16886__.js";
import _mod16912 from "16912__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16886[arg0];
    let tmp8;
    if (_mod16912(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16886[arg0];
    if (tmp3) {
      tmp3 = _mod16886[arg0][arg1];
    }
  }
  return tmp3;
};
