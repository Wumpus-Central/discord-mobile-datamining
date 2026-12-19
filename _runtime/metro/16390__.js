// _runtime/metro/16390__.js
import _mod16383 from "16383__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16383(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
