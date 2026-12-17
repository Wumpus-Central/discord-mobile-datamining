// _runtime/metro/16210__.js
import _mod16203 from "16203__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16203(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
