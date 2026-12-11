// _runtime/metro/16029__.js
import _mod16022 from "16022__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16022(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
