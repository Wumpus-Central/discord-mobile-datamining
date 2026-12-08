// _runtime/metro/15923__.js
import _mod15924 from "15924__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod15924) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod15924(arg0, arg1);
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
