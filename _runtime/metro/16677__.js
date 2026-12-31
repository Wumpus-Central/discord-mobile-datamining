// _runtime/metro/16677__.js
import _mod16670 from "16670__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16670(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
