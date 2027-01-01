// _runtime/metro/16654__.js
import _mod16655 from "16655__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod16655) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16655(arg0, arg1);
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
