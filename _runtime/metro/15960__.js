// _runtime/metro/15960__.js
import _mod15953 from "15953__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod15953(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
