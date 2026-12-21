// _runtime/metro/16616__.js
import _mod16588 from "16588__.js";
import _mod16614 from "16614__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16588[arg0];
    let tmp8;
    if (_mod16614(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16588[arg0];
    if (tmp3) {
      tmp3 = _mod16588[arg0][arg1];
    }
  }
  return tmp3;
};
