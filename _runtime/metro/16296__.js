// _runtime/metro/16296__.js
import _mod16297 from "16297__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod16297) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16297(arg0, arg1);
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
