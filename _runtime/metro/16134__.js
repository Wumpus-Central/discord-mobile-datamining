// _runtime/metro/16134__.js
import _mod16135 from "16135__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod16135) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16135(arg0, arg1);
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
