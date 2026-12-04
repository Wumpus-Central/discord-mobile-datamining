// _runtime/metro/15819__.js
import _mod15812 from "15812__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod15812(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
