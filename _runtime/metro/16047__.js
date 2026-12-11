// _runtime/metro/16047__.js
import _mod16040 from "16040__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16040(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
