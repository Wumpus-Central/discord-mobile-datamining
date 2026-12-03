// _runtime/metro/15751__.js
import _mod15744 from "15744__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod15744(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
