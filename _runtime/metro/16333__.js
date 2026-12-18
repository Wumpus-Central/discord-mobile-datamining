// _runtime/metro/16333__.js
import _mod16326 from "16326__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16326(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
