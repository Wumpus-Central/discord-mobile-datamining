// _runtime/metro/16593__.js
import _mod16586 from "16586__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16586(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
