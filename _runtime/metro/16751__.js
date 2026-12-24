// _runtime/metro/16751__.js
import _mod16723 from "16723__.js";
import _mod16749 from "16749__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16723[arg0];
    let tmp8;
    if (_mod16749(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16723[arg0];
    if (tmp3) {
      tmp3 = _mod16723[arg0][arg1];
    }
  }
  return tmp3;
};
