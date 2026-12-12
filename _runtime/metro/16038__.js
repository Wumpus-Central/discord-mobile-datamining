// _runtime/metro/16038__.js
import _mod16039 from "16039__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod16039) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16039(arg0, arg1);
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
