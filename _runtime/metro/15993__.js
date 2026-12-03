// _runtime/metro/15993__.js
import _mod15991 from "15991__.js";

export default (arg0, arg1) => {
  const tmp = _mod15991(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
