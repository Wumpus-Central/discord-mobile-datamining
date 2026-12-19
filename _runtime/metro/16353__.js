// _runtime/metro/16353__.js
import _mod16354 from "16354__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod16354) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16354(arg0, arg1);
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
