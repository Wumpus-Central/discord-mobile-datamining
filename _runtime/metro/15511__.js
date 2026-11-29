// _runtime/metro/15511__.js
import _mod15512 from "15512__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod15512) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod15512(arg0, arg1);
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
