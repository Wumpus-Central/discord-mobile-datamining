// _runtime/metro/16398__.js
import _mod16391 from "16391__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16391(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
