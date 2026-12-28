// _runtime/metro/16542__.js
import _mod16535 from "16535__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16535(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
