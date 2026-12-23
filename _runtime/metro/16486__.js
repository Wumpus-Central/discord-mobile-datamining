// _runtime/metro/16486__.js
import _mod16487 from "16487__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod16487) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16487(arg0, arg1);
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
