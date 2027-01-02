// _runtime/metro/16937__.js
import _mod16935 from "16935__.js";

export default (arg0, arg1) => {
  const tmp = _mod16935(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
