// _runtime/metro/16075__.js
import _mod16068 from "16068__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16068(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
