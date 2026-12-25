// _runtime/metro/16497__.js
import _mod16498 from "16498__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod16498) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16498(arg0, arg1);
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
