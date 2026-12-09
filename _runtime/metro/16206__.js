// _runtime/metro/16206__.js
import _mod16178 from "16178__.js";
import _mod16204 from "16204__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16178[arg0];
    let tmp8;
    if (_mod16204(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16178[arg0];
    if (tmp3) {
      tmp3 = _mod16178[arg0][arg1];
    }
  }
  return tmp3;
};
