// _runtime/metro/16076__.js
import _mod16069 from "16069__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16069(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
