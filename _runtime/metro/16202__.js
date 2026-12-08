// _runtime/metro/16202__.js
import _mod16200 from "16200__.js";

export default (arg0, arg1) => {
  const tmp = _mod16200(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
