// _runtime/metro/16696__.js
import _mod16689 from "16689__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16689(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
