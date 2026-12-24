// _runtime/metro/16496__.js
import _mod16497 from "16497__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod16497) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16497(arg0, arg1);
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
