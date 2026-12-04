// _runtime/metro/15820__.js
import _mod15813 from "15813__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod15813(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
