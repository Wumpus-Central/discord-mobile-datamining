// _runtime/metro/16169__.js
import _mod16162 from "16162__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16162(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
