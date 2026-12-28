// _runtime/metro/16760__.js
import _mod16732 from "16732__.js";
import _mod16758 from "16758__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16732[arg0];
    let tmp8;
    if (_mod16758(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16732[arg0];
    if (tmp3) {
      tmp3 = _mod16732[arg0][arg1];
    }
  }
  return tmp3;
};
