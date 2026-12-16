// _runtime/metro/16132__.js
import _mod16133 from "16133__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod16133) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16133(arg0, arg1);
      return tmp8;
    } catch (tmp10) {
      if (tmp) {
        throw tmp10;
      } else {
        return null;
      }
    }
  }
};
