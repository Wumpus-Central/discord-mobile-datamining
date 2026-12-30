// _runtime/metro/16656__.js
import _mod16649 from "16649__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16649(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
