// _runtime/metro/16133__.js
import _mod16131 from "16131__.js";

export default (arg0, arg1) => {
  const tmp = _mod16131(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
