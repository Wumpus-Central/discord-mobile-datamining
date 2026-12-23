// _runtime/metro/16523__.js
import _mod16516 from "16516__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16516(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
