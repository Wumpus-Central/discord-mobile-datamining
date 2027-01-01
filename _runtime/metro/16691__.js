// _runtime/metro/16691__.js
import _mod16684 from "16684__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16684(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
