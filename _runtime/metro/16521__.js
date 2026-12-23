// _runtime/metro/16521__.js
import _mod16514 from "16514__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16514(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
