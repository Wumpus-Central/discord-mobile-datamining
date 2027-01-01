// _runtime/metro/16932__.js
import _mod16930 from "16930__.js";

export default (arg0, arg1) => {
  const tmp = _mod16930(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
