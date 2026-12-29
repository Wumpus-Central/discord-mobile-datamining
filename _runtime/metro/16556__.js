// _runtime/metro/16556__.js
import _mod16557 from "16557__.js";

export default (arg0, arg1) => {
  if (arg0 instanceof _mod16557) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16557(arg0, arg1);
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
