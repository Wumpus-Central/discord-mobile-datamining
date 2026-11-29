// _runtime/metro/15548__.js
import _mod15541 from "15541__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod15541(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
