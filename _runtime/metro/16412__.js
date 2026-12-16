// _runtime/metro/16412__.js
import _mod16410 from "16410__.js";

export default (arg0, arg1) => {
  const tmp = _mod16410(arg0);
  if (tmp < 0) {
    let tmp3 = max(tmp + arg1, 0);
  } else {
    tmp3 = min(tmp, arg1);
  }
  return tmp3;
};
