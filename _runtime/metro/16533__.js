// _runtime/metro/16533__.js
import _mod16526 from "16526__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16526(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
