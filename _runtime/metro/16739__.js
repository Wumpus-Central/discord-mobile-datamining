// _runtime/metro/16739__.js
import _mod16711 from "16711__.js";
import _mod16737 from "16737__.js";

export default (arg0, arg1) => {
  if (arguments.length < 2) {
    const tmp7 = _mod16711[arg0];
    let tmp8;
    if (_mod16737(tmp7)) {
      tmp8 = tmp7;
    }
    let tmp3 = tmp8;
  } else {
    tmp3 = _mod16711[arg0];
    if (tmp3) {
      tmp3 = _mod16711[arg0][arg1];
    }
  }
  return tmp3;
};
