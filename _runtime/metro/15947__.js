// _runtime/metro/15947__.js
import _mod15940 from "15940__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod15940(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
