// === Module 16640: ? ===

// Module 16640
import _mod16641 from "module_16641" /* 16641 */;


export default (arg0, arg1) => {
  if (arg0 instanceof _mod16641) {
    return arg0;
  } else {
    try {
      const tmp8 = new _mod16641(arg0, arg1);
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