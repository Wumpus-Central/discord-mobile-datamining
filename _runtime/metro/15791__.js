// _runtime/metro/15791__.js
import _mod15789 from "15789__.js";

export default (arg0, arg1) => {
  const tmp = _mod15789(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
