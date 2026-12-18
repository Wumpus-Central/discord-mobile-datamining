// === Module 16296: ? ===

// Module 16296
import _mod16297 from "module_16297" /* 16297 */;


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