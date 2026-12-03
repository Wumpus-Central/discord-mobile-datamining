// _runtime/metro/15696__.js
import _mod15689 from "15689__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod15689(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
