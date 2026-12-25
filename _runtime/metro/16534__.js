// _runtime/metro/16534__.js
import _mod16527 from "16527__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16527(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
