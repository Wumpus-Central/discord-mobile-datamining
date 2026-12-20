// _runtime/metro/16393__.js
import _mod16386 from "16386__.js";

export default (arg0, arg1) => {
  try {
    const tmp8 = new _mod16386(arg0, arg1);
    let str = tmp8.range;
    if (!str) {
      str = "*";
    }
    return str;
  } catch (err) {
    return null;
  }
};
