// _runtime/metro/16155__.js
import _mod16148 from "16148__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16148(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
