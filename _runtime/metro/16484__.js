// _runtime/metro/16484__.js
import _mod16485 from "16485__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod16485) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16485(arg0, arg1);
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
