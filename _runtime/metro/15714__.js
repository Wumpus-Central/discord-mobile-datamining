// _runtime/metro/15714__.js
import _mod15715 from "15715__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod15715) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod15715(arg0, arg1);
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
