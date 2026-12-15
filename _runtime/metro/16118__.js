// _runtime/metro/16118__.js
import _mod16119 from "16119__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod16119) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16119(arg0, arg1);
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
