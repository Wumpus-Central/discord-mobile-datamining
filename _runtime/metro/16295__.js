// _runtime/metro/16295__.js
import _mod16267 from "16267__.js";
import _mod16293 from "16293__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16267[arg0];
    let tmp8;
    if (_mod16293(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16267[arg0];
    if (tmp3) {
      tmp3 = _mod16267[arg0][arg1];
    }
  }
  return tmp3;
};
